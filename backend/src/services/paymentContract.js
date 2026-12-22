export const PAYMENT_ADAPTER_METHODS = Object.freeze(['createCheckoutSession', 'retrievePaymentStatus', 'verifyPayment', 'verifyWebhookSignature', 'refundPayment', 'retrieveSubscription', 'cancelSubscription']);

export function isPaymentAdapter(adapter) { return Boolean(adapter) && PAYMENT_ADAPTER_METHODS.every((method) => typeof adapter[method] === 'function'); }
