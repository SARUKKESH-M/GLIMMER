import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { SectionHeader } from '../../components/sections/SectionHeader/SectionHeader';
import { PriceLabel } from '../../components/common/PriceLabel/PriceLabel';
import { Badge } from '../../components/common/Badge/Badge';
import { Button } from '../../components/common/Button/Button';
import { TextInput } from '../../components/forms/TextInput/TextInput';
import { Dropdown } from '../../components/forms/Dropdown/Dropdown';
import { ROUTES } from '../../config/constants';
import { orderService } from '../../services/orderService';
import { ShieldCheck, CreditCard, QrCode, Building, CheckCircle2, ArrowRight } from 'lucide-react';

export const CheckoutPage = () => {
  const { cartItems, totalAmount, clearCart, includeHeritagePackaging } = useCart();
  const { user } = useAuth();
  const { addNotification } = useNotification();
  const navigate = useNavigate();

  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment
  const [paymentMethod, setPaymentMethod] = useState('UPI'); // UPI | CARD | NETBANKING
  const [upiId, setUpiId] = useState('arjun@upi');
  const [loading, setLoading] = useState(false);

  // Address State
  const [address, setAddress] = useState({
    fullName: user?.name || 'Arjun',
    street: '14 Cathedral Road, Gopalapuram',
    city: 'Chennai',
    district: 'Chennai District',
    state: 'Tamil Nadu',
    pincode: '600086',
  });

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const shippingAddressStr = `${address.fullName}, ${address.street}, ${address.city}, ${address.district}, ${address.state} - ${address.pincode}`;
      const res = await orderService.createOrder({
        shipping_address: shippingAddressStr,
        payment_method: paymentMethod,
      });

      const createdOrder = res?.data || res;
      await clearCart();
      addNotification('Order placed successfully! Generated GI Certificate of Provenance.', 'success');
      navigate(ROUTES.ORDER_SUCCESS, { state: { order: createdOrder } });
    } catch (err) {
      addNotification(err.message || 'Payment processing failed.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 'var(--space-12) var(--space-4)', backgroundColor: 'var(--color-bg-parchment)' }}>
      <div className="container" style={{ maxWidth: '960px' }}>
        <SectionHeader
          subtitle="Secure Patronage Checkout"
          title="Finalize Heritage Acquisition"
          description="Your transaction is encrypted. Each order includes a physical Certificate of Provenance."
        />

        {/* Step Indicator */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: step >= 1 ? 'var(--color-primary-dark)' : 'var(--color-text-muted)' }}>
            <span style={{
              width: '28px', height: '28px', borderRadius: '50%',
              backgroundColor: step >= 1 ? 'var(--color-primary-dark)' : 'var(--color-border)',
              color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--font-xs)', fontWeight: 'bold'
            }}>1</span>
            <span style={{ fontSize: 'var(--font-sm)', fontWeight: step === 1 ? 'bold' : 'normal' }}>Shipping Address</span>
          </div>
          <div style={{ width: '40px', height: '1px', backgroundColor: 'var(--color-border)' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: step >= 2 ? 'var(--color-primary-dark)' : 'var(--color-text-muted)' }}>
            <span style={{
              width: '28px', height: '28px', borderRadius: '50%',
              backgroundColor: step >= 2 ? 'var(--color-primary-dark)' : 'var(--color-border)',
              color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--font-xs)', fontWeight: 'bold'
            }}>2</span>
            <span style={{ fontSize: 'var(--font-sm)', fontWeight: step === 2 ? 'bold' : 'normal' }}>Payment & Confirmation</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-8)' }}>
          {/* Main Checkout Form */}
          <div style={{ backgroundColor: 'var(--color-surface)', padding: 'var(--space-6)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-md)' }}>
            {step === 1 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                <h3 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-xl)', color: 'var(--color-primary-dark)' }}>
                  Delivery Address
                </h3>
                <TextInput
                  label="Full Name"
                  value={address.fullName}
                  onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                  required
                />
                <TextInput
                  label="Street Address / House Name"
                  value={address.street}
                  onChange={(e) => setAddress({ ...address, street: e.target.value })}
                  required
                />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
                  <TextInput
                    label="City / Town"
                    value={address.city}
                    onChange={(e) => setAddress({ ...address, city: e.target.value })}
                    required
                  />
                  <Dropdown
                    label="District"
                    value={address.district}
                    onChange={(e) => setAddress({ ...address, district: e.target.value })}
                    options={[
                      { value: 'Chennai District', label: 'Chennai District' },
                      { value: 'Coimbatore District', label: 'Coimbatore District' },
                      { value: 'Thanjavur District', label: 'Thanjavur District' },
                      { value: 'Kanchipuram District', label: 'Kanchipuram District' },
                      { value: 'Madurai District', label: 'Madurai District' },
                    ]}
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
                  <TextInput label="State" value={address.state} readOnly />
                  <TextInput
                    label="PIN Code"
                    value={address.pincode}
                    onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                    required
                  />
                </div>

                <Button variant="primary" size="lg" fullWidth onClick={() => setStep(2)} rightIcon={<ArrowRight size={18} />}>
                  Continue to Payment
                </Button>
              </div>
            ) : (
              <form onSubmit={handlePlaceOrder} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                <h3 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-xl)', color: 'var(--color-primary-dark)' }}>
                  Select Payment Method
                </h3>

                {/* Radio Options */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                  {[
                    { id: 'UPI', label: 'Instant UPI (GPay, PhonePe, Paytm)', icon: <QrCode size={18} /> },
                    { id: 'CARD', label: 'Credit / Debit Card (Visa, Mastercard, RuPay)', icon: <CreditCard size={18} /> },
                    { id: 'NETBANKING', label: 'NetBanking (Indian Banks)', icon: <Building size={18} /> },
                  ].map((method) => (
                    <label
                      key={method.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--space-3)',
                        padding: 'var(--space-3) var(--space-4)',
                        borderRadius: 'var(--radius-lg)',
                        border: '1px solid',
                        borderColor: paymentMethod === method.id ? 'var(--color-gold-dark)' : 'var(--color-border)',
                        backgroundColor: paymentMethod === method.id ? 'var(--color-gold-light)' : 'var(--color-bg-warm)',
                        cursor: 'pointer',
                        fontSize: 'var(--font-sm)',
                        fontWeight: 'medium',
                      }}
                    >
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === method.id}
                        onChange={() => setPaymentMethod(method.id)}
                      />
                      {method.icon}
                      <span>{method.label}</span>
                    </label>
                  ))}
                </div>

                {paymentMethod === 'UPI' && (
                  <TextInput
                    label="UPI ID"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="name@upi"
                    required
                  />
                )}

                <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-2)' }}>
                  <Button variant="outline" size="lg" onClick={() => setStep(1)}>
                    Back
                  </Button>
                  <Button type="submit" variant="primary" size="lg" fullWidth isLoading={loading}>
                    Confirm & Complete Patronage (₹{totalAmount.toLocaleString('en-IN')})
                  </Button>
                </div>
              </form>
            )}
          </div>

          {/* Order Review Side Card */}
          <div style={{ backgroundColor: 'var(--color-bg-warm)', padding: 'var(--space-6)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--color-border-gold)', height: 'fit-content' }}>
            <h4 style={{ fontFamily: 'var(--font-family-display)', fontSize: 'var(--font-lg)', color: 'var(--color-primary-dark)', marginBottom: '1rem' }}>
              Order Review
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginBottom: '1rem' }}>
              {cartItems.map((item) => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-xs)' }}>
                  <div>
                    <strong style={{ display: 'block', color: 'var(--color-primary-dark)' }}>{item.title}</strong>
                    <span style={{ color: 'var(--color-text-muted)' }}>Qty: {item.quantity} • By {item.artisanName}</span>
                  </div>
                  <PriceLabel amount={item.price * item.quantity} size="sm" />
                </div>
              ))}
            </div>

            <div style={{ borderTop: '1px dashed var(--color-border)', paddingTop: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ color: 'var(--color-primary-dark)', fontSize: 'var(--font-base)' }}>Total Amount</strong>
              <PriceLabel amount={totalAmount} size="lg" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
