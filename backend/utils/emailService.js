import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

// Create transporter
const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
    }
});

// Send order confirmation email
export const sendOrderConfirmationEmail = async (order, customerEmail) => {
    try {
        const itemsList = order.items.map(item => `
      <tr>
        <td style="padding: 10px; border-bottom: 1px solid #eee;">
          ${item.name}
        </td>
        <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: center;">
          ${item.quantity}
        </td>
        <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">
          ₹${item.finalPrice.toFixed(2)}
        </td>
      </tr>
    `).join('');

        const emailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #8B2635 0%, #A0522D 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
          .order-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .table { width: 100%; border-collapse: collapse; margin: 20px 0; }
          .total { font-size: 18px; font-weight: bold; color: #8B2635; }
          .footer { text-align: center; padding: 20px; color: #666; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0;">Order Confirmed!</h1>
            <p style="margin: 10px 0 0 0;">Thank you for supporting our artisans</p>
          </div>
          <div class="content">
            <p>Dear ${order.shippingAddress.name},</p>
            <p>Your order has been successfully placed. We're excited to deliver these handcrafted treasures to you!</p>
            
            <div class="order-details">
              <h2 style="color: #8B2635; margin-top: 0;">Order Details</h2>
              <p><strong>Order Number:</strong> ${order.orderNumber}</p>
              <p><strong>Order Date:</strong> ${new Date(order.createdAt).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })}</p>
              <p><strong>Payment Method:</strong> ${order.paymentMethod === 'upi' ? 'UPI' : 'Cash on Delivery'}</p>
              <p><strong>Payment Status:</strong> ${order.paymentStatus.charAt(0).toUpperCase() + order.paymentStatus.slice(1)}</p>
              <p><strong>Delivery Method:</strong> ${order.deliveryMethod === 'self-pickup' ? 'Self Pick-up' : 'Seller-Managed Delivery'}</p>
              ${order.openBoxDelivery ? '<p><strong>Open Box Delivery:</strong> Yes</p>' : ''}
            </div>

            <h3 style="color: #8B2635;">Items Ordered</h3>
            <table class="table">
              <thead>
                <tr style="background: #f5f5f5;">
                  <th style="padding: 10px; text-align: left;">Product</th>
                  <th style="padding: 10px; text-align: center;">Quantity</th>
                  <th style="padding: 10px; text-align: right;">Price</th>
                </tr>
              </thead>
              <tbody>
                ${itemsList}
              </tbody>
            </table>

            <div style="text-align: right; margin-top: 20px;">
              <p>Subtotal: ₹${order.subtotal.toFixed(2)}</p>
              ${order.totalDiscount > 0 ? `<p style="color: #28a745;">Discount: -₹${order.totalDiscount.toFixed(2)}</p>` : ''}
              ${order.deliveryCharges > 0 ? `<p>Delivery Charges: ₹${order.deliveryCharges.toFixed(2)}</p>` : ''}
              <p class="total">Total Amount: ₹${order.totalAmount.toFixed(2)}</p>
            </div>

            <div class="order-details" style="margin-top: 30px;">
              <h3 style="color: #8B2635; margin-top: 0;">Shipping Address</h3>
              <p>
                ${order.shippingAddress.name}<br>
                ${order.shippingAddress.phone}<br>
                ${order.shippingAddress.street}<br>
                ${order.shippingAddress.city}, ${order.shippingAddress.state} - ${order.shippingAddress.pincode}<br>
                ${order.shippingAddress.country}
              </p>
            </div>

            <p style="margin-top: 30px;">You can track your order status by logging into your account.</p>
            <p style="color: #8B2635; font-style: italic;">Every purchase supports women artisans and preserves our cultural heritage. Thank you for being part of this journey!</p>
          </div>
          <div class="footer">
            <p>BanaCrafts - Handmade with Love</p>
            <p>Banasthali Vidyapith</p>
          </div>
        </div>
      </body>
      </html>
    `;

        const mailOptions = {
            from: process.env.EMAIL_FROM,
            to: customerEmail,
            subject: `Order Confirmation - ${order.orderNumber}`,
            html: emailHtml
        };

        await transporter.sendMail(mailOptions);
        console.log(`Order confirmation email sent to ${customerEmail}`);

        return { success: true };
    } catch (error) {
        console.error('Error sending email:', error);
        return { success: false, error: error.message };
    }
};

// Verify email configuration
export const verifyEmailConfig = async () => {
    try {
        await transporter.verify();
        console.log('Email server is ready to send messages');
        return true;
    } catch (error) {
        console.error('Email configuration error:', error);
        return false;
    }
};
