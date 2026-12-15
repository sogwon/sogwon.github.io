export const pageReturn = (check) => {
    const doc = globalThis.document;
    if (doc === undefined)
        return () => { };
    let hidden = doc.visibilityState === 'hidden';
    const onChange = () => {
        if (doc.visibilityState === 'hidden')
            hidden = true;
        else if (hidden) {
            hidden = false;
            check();
        }
    };
    doc.addEventListener('visibilitychange', onChange);
    return () => doc.removeEventListener('visibilitychange', onChange);
};
const PG_OS = 'WEBGL';
const PG = 'PG';
const MIN_QUANTITY = 1;
const MAX_QUANTITY = 999;
export function createPayment(axyl) {
    let busy = false;
    const closing = new Set();
    async function pay(win, order, options) {
        const closeOnAbort = () => win.close();
        let run;
        let shown = false;
        try {
            run = {
                order,
                region: { country: order.country, language: order.language },
                call: callOptions(options.signal),
                player: watchPlayer(axyl),
            };
            options.signal?.addEventListener('abort', closeOnAbort, { once: true });
            const ready = await prepare(run);
            if (ready.kind !== 'ready')
                return ready;
            const beforeWindow = run.player.interrupted(OK, PLAYER_CHANGED_BEFORE_WINDOW, 'storePurchase');
            if (beforeWindow)
                return beforeWindow;
            const found = await waitForPurchase(run, win, ready.payUrl, options.onReturn, () => {
                shown = true;
            });
            if (found.kind !== 'found')
                return found;
            const beforeRecord = run.player.interrupted(OK, PLAYER_CHANGED_AFTER_WINDOW, 'restore');
            if (beforeRecord)
                return beforeRecord;
            return await record(run, found.purchase);
        }
        finally {
            options.signal?.removeEventListener('abort', closeOnAbort);
            run?.player.stop();
            if (!shown)
                win.close();
            busy = false;
        }
    }
    async function prepare({ order, region, call, player }) {
        const pre = await axyl.payment.createPrePurchase({
            body: {
                ...region,
                providerId: PG,
                productId: order.productId,
                price: order.price,
                currency: order.currency,
                requestDate: new Date().toISOString(),
                ...present({
                    serverId: order.serverId,
                    iapPayload: order.iapPayload,
                    accountUuid: order.accountUuid,
                }),
            },
        }, call);
        let halt = player.interrupted(pre, PLAYER_CHANGED_BEFORE_WINDOW, 'prePurchase');
        if (halt)
            return halt;
        if (pre.kind !== 'success')
            return toPaymentResult(pre, 'prePurchase');
        const url = await axyl.payment.createPaymentUrl({
            body: {
                ...region,
                providerId: PG,
                os: PG_OS,
                productId: order.productId,
                quantity: order.quantity ?? 1,
                ...present({
                    serverId: order.serverId,
                    iapPayload: order.iapPayload,
                    appVersion: order.appVersion,
                }),
            },
        }, call);
        halt = player.interrupted(url, PLAYER_CHANGED_BEFORE_WINDOW, 'storePurchase');
        if (halt)
            return halt;
        if (url.kind !== 'success')
            return toPaymentResult(url, 'storePurchase');
        const payUrl = url.data?.payUrl;
        if (typeof payUrl !== 'string' || !payUrl) {
            return fail('Internal', 'The server issued a PG order without a payment page URL.', 'storePurchase');
        }
        return { kind: 'ready', payUrl };
    }
    async function waitForPurchase({ order, region, call, player }, win, payUrl, onReturn, onShow) {
        const restore = () => axyl.payment
            .restorePurchases({ body: restoreBody({ ...order, ...region }) }, call)
            .then(checkedRestore);
        const pick = (r) => r.kind === 'success'
            ? purchasesOf(r.data?.restores).find((p) => p.productId === order.productId)
            : undefined;
        let checking;
        let foundEarly = () => { };
        const early = new Promise((resolve) => (foundEarly = resolve));
        const watch = onReturn === undefined ? pageReturn : onReturn;
        let watching = false;
        const check = () => {
            if (!watching || checking !== undefined || player.changed || axyl.isDisposed())
                return;
            const lookup = restore().then((r) => {
                if (!player.changed && pick(r) !== undefined)
                    foundEarly(r);
                return r;
            }, () => undefined);
            checking = lookup;
            void lookup.finally(() => {
                if (checking === lookup)
                    checking = undefined;
            });
        };
        let stopWatch;
        try {
            const stop = watch?.(check);
            if (typeof stop === 'function')
                stopWatch = stop;
        }
        catch {
        }
        watching = stopWatch !== undefined;
        let first;
        onShow();
        try {
            first = await Promise.race([
                win.show(payUrl).then((shown) => ({ shown })),
                early.then((restored) => ({ restored })),
            ]);
        }
        finally {
            watching = false;
            try {
                stopWatch?.();
            }
            catch {
            }
        }
        let halt;
        let restored;
        if ('restored' in first) {
            restored = first.restored;
        }
        else {
            const { shown } = first;
            halt = player.interrupted(shown, PLAYER_CHANGED_AFTER_WINDOW, 'storePurchase');
            if (halt)
                return halt;
            if (shown.kind !== 'closed')
                return { kind: 'failure', error: shown.error, step: 'storePurchase' };
            const prior = await checking;
            if (prior !== undefined && pick(prior) !== undefined) {
                restored = prior;
            }
            else {
                halt = player.interrupted(shown, PLAYER_CHANGED_AFTER_WINDOW, 'storePurchase');
                if (halt)
                    return halt;
                restored = await restore();
            }
        }
        halt = player.interrupted(restored, PLAYER_CHANGED_AFTER_WINDOW, 'restore');
        if (halt)
            return halt;
        if (restored.kind !== 'success')
            return toPaymentResult(restored, 'restore');
        const purchase = pick(restored);
        if (!purchase)
            return { kind: 'notFound' };
        return { kind: 'found', purchase };
    }
    async function record({ order, region, call, player }, purchase) {
        const recorded = await axyl.payment.recordStorePurchase({
            body: {
                ...region,
                providerId: PG,
                axylReceipt: purchase.axylReceipt,
                productId: purchase.productId ?? order.productId,
                ...present({
                    price: purchase.price ?? order.price,
                    currency: purchase.currency ?? order.currency,
                    orderId: purchase.orderId,
                    storeTransactionId: purchase.storeTransactionId,
                    iapPayload: purchase.iapPayload ?? order.iapPayload,
                    serverId: order.serverId,
                    accountUuid: order.accountUuid,
                }),
            },
        }, call);
        const halt = player.interrupted(recorded, PLAYER_CHANGED_AFTER_WINDOW, 'record');
        if (halt?.error.externalCode === SESSION_CHANGED)
            return halt;
        if (halt)
            return { ...halt, purchase };
        if (recorded.kind !== 'success')
            return { ...toPaymentResult(recorded, 'record'), purchase };
        return { kind: 'success', purchase };
    }
    return {
        listProducts: async (query, options = {}) => {
            const r = await axyl.payment.fetchPgProducts({
                body: {
                    providerId: PG,
                    country: query.country,
                    language: query.language,
                    currency: query.currency,
                    ...present({
                        productType: query.productType,
                        serverId: query.serverId,
                        appVersion: query.appVersion,
                    }),
                },
            }, options);
            if (r.kind !== 'success')
                return toPaymentResult(r, 'products');
            return { kind: 'success', products: r.data?.products ?? [] };
        },
        openPayment: (input, options = {}) => {
            const order = copyOrder(input);
            if (!axyl.isDisposed()) {
                if (busy)
                    return Promise.resolve(fail('Aborted', 'Another payment is in progress.', 'validate', 'Payment_InProgress'));
                if (options.signal?.aborted) {
                    return Promise.resolve(fail('Cancelled', 'The payment was cancelled before it started.', 'validate'));
                }
                const invalid = invalidOrder(order);
                if (invalid !== undefined)
                    return Promise.resolve(fail('InvalidArgument', invalid, 'validate'));
            }
            let win;
            try {
                win = axyl.payment.openPaymentWindow();
            }
            catch (e) {
                return Promise.reject(e);
            }
            busy = true;
            return pay(win, order, options);
        },
        recoverPurchases: async (region, options = {}) => {
            if (!axyl.isDisposed() && options.signal?.aborted) {
                return fail('Cancelled', 'The lookup was cancelled before it started.', 'validate');
            }
            const player = watchPlayer(axyl);
            try {
                const r = checkedRestore(await axyl.payment.restorePurchases({ body: restoreBody(region) }, options));
                const halt = player.interrupted(r, 'The sign-in state changed during the lookup. Look up again for the player now signed in.', 'restore');
                if (halt)
                    return halt;
                if (r.kind !== 'success')
                    return toPaymentResult(r, 'restore');
                return { kind: 'success', purchases: purchasesOf(r.data?.restores) };
            }
            finally {
                player.stop();
            }
        },
        closePurchase: async (purchase, options = {}) => {
            const alive = !axyl.isDisposed();
            if (alive && options.signal?.aborted) {
                return fail('Cancelled', 'The close was cancelled before it started.', 'validate');
            }
            const axylReceipt = isFilled(options.receipt) ? options.receipt : purchase?.axylReceipt;
            if (alive && !isFilled(axylReceipt)) {
                return fail('InvalidArgument', 'Closing a purchase needs its receipt. Verify and grant it on your game server first. Nothing was sent.', 'validate');
            }
            const keys = [...new Set([purchase?.axylReceipt, axylReceipt].filter(isFilled))];
            if (alive && keys.some((key) => closing.has(key))) {
                return fail('Aborted', 'This purchase is already being closed. Use the result of that call.', 'validate', 'Payment_CloseInProgress');
            }
            for (const key of keys)
                closing.add(key);
            try {
                const r = await axyl.payment.finalizePurchase({ body: { axylReceipt: axylReceipt ?? '', providerId: PG } }, callOptions(options.signal));
                if (r.kind !== 'success')
                    return toPaymentResult(r, 'finalize');
                return {
                    kind: 'success',
                    orderId: r.data?.orderId,
                    storeTransactionId: r.data?.storeTransactionId ?? undefined,
                };
            }
            finally {
                for (const key of keys)
                    closing.delete(key);
            }
        },
    };
}
const SESSION_CHANGED = 'Auth_SessionChanged';
const OK = { kind: 'success' };
const PLAYER_CHANGED_BEFORE_WINDOW = 'The sign-in state changed before the payment page opened. Nothing was paid. Start the payment again.';
const PLAYER_CHANGED_AFTER_WINDOW = 'The sign-in state changed during the payment. Sign in as the player who paid, then call recoverPurchases().';
function watchPlayer(axyl) {
    let changed = false;
    const stop = axyl.session.on('change', () => {
        changed = true;
    });
    return {
        interrupted(result, changedMessage, at) {
            if (changed)
                return fail('FailedPrecondition', changedMessage, at, SESSION_CHANGED);
            if (result.kind === 'failure' && result.error?.code === 'Cancelled')
                return undefined;
            if (axyl.isDisposed()) {
                return fail('Cancelled', 'The client was disposed during the call.', at);
            }
            return undefined;
        },
        get changed() {
            return changed;
        },
        stop,
    };
}
function restoreBody(region) {
    return {
        providerId: PG,
        country: region.country,
        language: region.language,
        ...present({ serverId: region.serverId, appVersion: region.appVersion }),
    };
}
function checkedRestore(r) {
    if (r.kind !== 'success')
        return r;
    const list = r.data?.restores;
    if (list === undefined || list === null)
        return r;
    if (Array.isArray(list) && list.every((p) => typeof p === 'object' && p !== null))
        return r;
    return {
        kind: 'failure',
        error: {
            code: 'Internal',
            message: 'The restore response has no usable purchase list.',
            ...(r.traceId !== undefined && { traceId: r.traceId }),
        },
    };
}
function purchasesOf(entries) {
    return (entries ?? []).filter((p) => typeof p.axylReceipt === 'string' && p.axylReceipt !== '');
}
function copyOrder(order) {
    if (typeof order !== 'object' || order === null)
        return order;
    const { productId, price, currency, quantity, iapPayload, accountUuid, country, language, serverId, appVersion, } = order;
    return {
        productId,
        price,
        currency,
        country,
        language,
        ...present({ quantity, iapPayload, accountUuid, serverId, appVersion }),
    };
}
function invalidOrder(order) {
    if (typeof order !== 'object' || order === null) {
        return 'A purchase needs an order object. Nothing was sent.';
    }
    if (typeof order.productId !== 'string' || order.productId.trim() === '') {
        return 'A purchase needs a product ID. Nothing was sent.';
    }
    const quantity = order.quantity ?? MIN_QUANTITY;
    if (!Number.isInteger(quantity) || quantity < MIN_QUANTITY || quantity > MAX_QUANTITY) {
        return `A PG order must contain between ${MIN_QUANTITY} and ${MAX_QUANTITY} items. Nothing was sent.`;
    }
    if (typeof order.price !== 'number' || !Number.isFinite(order.price) || order.price < 0) {
        return 'A purchase needs the price the player saw, as a finite number of 0 or more. Nothing was sent.';
    }
    if (typeof order.currency !== 'string' || order.currency.trim() === '') {
        return 'A purchase needs the currency of its price. Nothing was sent.';
    }
    return undefined;
}
function present(fields) {
    return Object.fromEntries(Object.entries(fields).filter(([, v]) => v !== undefined && v !== null));
}
function fail(code, message, step, externalCode) {
    return {
        kind: 'failure',
        error: { code, message, ...(externalCode !== undefined && { externalCode }) },
        step,
    };
}
function toPaymentResult(r, step) {
    return r.kind === 'failure'
        ? { kind: 'failure', error: r.error, step }
        : { kind: 'businessOutcome', code: r.code, step };
}
const isFilled = (v) => typeof v === 'string' && v.trim() !== '';
const callOptions = (signal) => (signal ? { signal } : {});
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const DECIMAL = /^(0|-?[1-9]\d*)$/;
const LONG_MIN = BigInt('-9223372036854775808');
const LONG_MAX = BigInt('9223372036854775807');
export async function accountUuid(namespace, playerId) {
    if (typeof namespace !== 'string' || !UUID.test(namespace))
        return null;
    if (typeof playerId !== 'string' || !DECIMAL.test(playerId))
        return null;
    const id = BigInt(playerId);
    if (id < LONG_MIN || id > LONG_MAX)
        return null;
    if (globalThis.crypto?.subtle === undefined)
        return null;
    const ns = namespace.replaceAll('-', '');
    const name = new TextEncoder().encode(playerId);
    const input = new Uint8Array(16 + name.length);
    for (let i = 0; i < 16; i++)
        input[i] = Number.parseInt(ns.slice(i * 2, i * 2 + 2), 16);
    input.set(name, 16);
    const hash = new Uint8Array(await crypto.subtle.digest('SHA-1', input));
    hash[6] = (hash[6] & 0x0f) | 0x50;
    hash[8] = (hash[8] & 0x3f) | 0x80;
    const hex = Array.from(hash.subarray(0, 16), (b) => b.toString(16).padStart(2, '0')).join('');
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}
