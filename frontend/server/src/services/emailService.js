import { Resend } from 'resend';

export function createEmailService() {
  const resend = new Resend(process.env.RESEND_API_KEY);

  return {
    async sendPasswordResetEmail({ to, resetUrl }) {
      const { data, error } = await resend.emails.send({
        from: process.env.EMAIL_FROM || 'onboarding@resend.dev',
        to: [to],
        subject: 'Reset your AlphaLens password',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2>Reset your password</h2>

            <p>
              We received a request to reset your AlphaLens password.
            </p>

            <p>
              Click the button below to create a new password.
            </p>

            <p>
              <a
                href="${resetUrl}"
                style="
                  display: inline-block;
                  padding: 12px 20px;
                  background: #171b24;
                  color: white;
                  text-decoration: none;
                  border-radius: 8px;
                "
              >
                Reset Password
              </a>
            </p>

            <p>
              This link will expire in 15 minutes.
            </p>

            <p>
              If you did not request a password reset, you can safely ignore this email.
            </p>

            <p>
              — AlphaLens
            </p>
          </div>
        `,
      });

      if (error) {
        console.error('Failed to send password reset email:', error);
        throw new Error('Unable to send password reset email.');
      }

      console.log(`Password reset email sent to ${to}.`);
      console.log(`Email ID: ${data?.id}`);

      return data;
    },
  };
}