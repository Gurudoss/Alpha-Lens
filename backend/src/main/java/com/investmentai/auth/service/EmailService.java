package com.investmentai.auth.service;

import com.resend.Resend;
import com.resend.services.emails.model.CreateEmailOptions;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EmailService {

    @Value("${resend.api-key}")
    private String resendApiKey;

    public void sendPasswordResetEmail(String to, String resetUrl) {

        System.out.println("=================================");
        System.out.println("RESEND EMAIL SERVICE CALLED");
        System.out.println("TO: " + to);
        System.out.println("=================================");

        Resend resend = new Resend(resendApiKey);

        CreateEmailOptions params = CreateEmailOptions.builder()
                .from("AlphaLens <onboarding@resend.dev>")
                .to(to)
                .subject("Reset your AlphaLens password")
                .html(
                        """
                        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
                            <h2>Reset your AlphaLens password</h2>

                            <p>Hello,</p>

                            <p>
                                We received a request to reset your AlphaLens password.
                            </p>

                            <p>
                                Click the button below to create a new password:
                            </p>

                            <p>
                                <a href="%s"
                                   style="
                                   display:inline-block;
                                   padding:12px 20px;
                                   background:#111827;
                                   color:white;
                                   text-decoration:none;
                                   border-radius:6px;">
                                    Reset Password
                                </a>
                            </p>

                            <p>
                                This link will expire in 15 minutes.
                            </p>

                            <p>
                                If you did not request a password reset,
                                you can safely ignore this email.
                            </p>

                            <p>
                                Regards,<br>
                                AlphaLens Team
                            </p>
                        </div>
                        """.formatted(resetUrl)
                )
                .build();

        try {
            var response = resend.emails().send(params);

            System.out.println("RESEND EMAIL ACCEPTED");
            System.out.println("EMAIL ID: " + response.getId());

        } catch (Exception ex) {
            System.err.println("Failed to send password reset email through Resend.");
            ex.printStackTrace();

            throw new RuntimeException(
                    "Unable to send password reset email.",
                    ex
            );
        }
    }
}