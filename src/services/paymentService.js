export const loadRazorpay = () => {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => {
      resolve(true);
    };
    script.onerror = () => {
      resolve(false);
    };
    document.body.appendChild(script);
  });
};

export const processPayment = (amount, currency, details) => {
  return new Promise(async (resolve, reject) => {
    const res = await loadRazorpay();

    if (!res) {
      reject(new Error('Razorpay SDK failed to load'));
      return;
    }

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: amount * 100, // Amount in paise
      currency: currency,
      name: "Airrang",
      description: details.description || "Travel Booking",
      image: "https://picsum.photos/seed/airrang/200/200",
      handler: function (response) {
        resolve({ success: true, paymentId: response.razorpay_payment_id });
      },
      prefill: {
        name: details.prefill?.name || "Guest",
        email: details.prefill?.email || "",
        contact: details.prefill?.contact || "",
      },
      theme: {
        color: "#ea580c",
      },
      modal: {
        ondismiss: function() {
          reject(new Error('Payment cancelled by user'));
        }
      }
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  });
};
