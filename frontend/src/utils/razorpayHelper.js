// src/utils/razorpayHelper.js
export function loadRazorpayScript() {
  return new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => reject(new Error('Razorpay SDK failed to load.'));
    document.body.appendChild(script);
  });
}

export function openRazorpayCheckout({ order, key, onSuccess, onFailure }) {
  if (!window.Razorpay) {
    onFailure({ message: 'Razorpay not loaded' });
    return;
  }

  const options = {
    key,
    amount: order.amount,
    currency: order.currency,
    name: 'Clinic Management',
    description: order.receipt || 'Payment',
    order_id: order.id,
    handler: function (response) {
      // response has razorpay_payment_id, razorpay_order_id, razorpay_signature
      onSuccess(response);
    },
    modal: {
      ondismiss: function () {
        onFailure({ message: 'Payment popup closed' });
      }
    },
    prefill: {
      name: '',
      email: ''
    }
  };

  const rzp = new window.Razorpay(options);
  rzp.open();
  return rzp;
}
