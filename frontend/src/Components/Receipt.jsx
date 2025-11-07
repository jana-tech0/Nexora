
const Receipt = ({ receipt, onContinueShopping }) => {
  if (!receipt) {
    return (
      <div className="empty-state">
        <h3>No receipt found</h3>
        <button onClick={onContinueShopping} className="btn btn-primary mt-4">
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="receipt">
      <div className="receipt-success">
        ✅ Order Successful!
      </div>
      
      <div className="receipt-order-id">
        Order ID: {receipt.orderId}
      </div>
      
      <div className="text-lg mb-4">
        Thank you for your purchase, <strong>{receipt.customer.name}</strong>!
      </div>
      
      <div className="text-sm text-gray-600 mb-6">
        A confirmation email has been sent to {receipt.customer.email}
      </div>

      <div className="receipt-items">
        <h4 className="font-bold text-lg mb-4 border-b pb-2">Order Details</h4>
        {receipt.items.map((item, index) => (
          <div key={index} className="receipt-item">
            <div className="flex-1">
              <div className="font-semibold">{item.name}</div>
              <div className="text-sm text-gray-600">
                {item.quantity} × ${item.price.toFixed(2)}
              </div>
            </div>
            <div className="font-semibold">
              ${item.subtotal.toFixed(2)}
            </div>
          </div>
        ))}
        
        <div className="receipt-total">
          <span>Total Amount:</span>
          <span>${receipt.total.toFixed(2)}</span>
        </div>
      </div>

      <div className="text-sm text-gray-600 mt-6 pt-4 border-t">
        <div>Order Date: {new Date(receipt.timestamp).toLocaleString()}</div>
        {receipt.customer.address && (
          <div className="mt-2">
            <div>Shipping Address:</div>
            <div className="font-medium">
              {receipt.customer.address}, {receipt.customer.city} {receipt.customer.zipCode}
            </div>
          </div>
        )}
      </div>

      <button 
        onClick={onContinueShopping}
        className="btn btn-primary mt-6 w-full"
      >
        Continue Shopping
      </button>
    </div>
  );
};

export default Receipt;