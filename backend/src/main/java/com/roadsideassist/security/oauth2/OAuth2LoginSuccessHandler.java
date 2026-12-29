package com.roadsideassist.security.oauth2;

// OAuth2LoginSuccessHandler - Success handler for OAuth2 login

import com.roadsideassist.model.Role;
import com.roadsideassist.model.User;
import com.roadsideassist.repository.UserRepository;
import com.roadsideassist.security.JwtUtils;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.SimpleUrlAuthenticationSuccessHandler;
import org.springframework.stereotype.Component;
import org.springframework.web.util.UriComponentsBuilder;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.Optional;

@Component
public class OAuth2LoginSuccessHandler extends SimpleUrlAuthenticationSuccessHandler {

    @Autowired
    private JwtUtils jwtUtils;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private com.roadsideassist.config.JwtProperties jwtProperties;

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response, Authentication authentication) throws IOException, ServletException {
        OAuth2User oauthUser = (OAuth2User) authentication.getPrincipal();
        String email = oauthUser.getAttribute("email");
        String name = oauthUser.getAttribute("name");
        String picture = oauthUser.getAttribute("picture");

        Optional<User> userOptional = userRepository.findByEmail(email);
        userOptional.ifPresentOrElse(
            existingUser -> {
                if (existingUser.getProvider() == null) {
                    existingUser.setProvider("GOOGLE");
                    existingUser.setProviderId(oauthUser.getName());
                    existingUser.setProfilePicture(picture);
                    userRepository.save(java.util.Objects.requireNonNull(existingUser));
                }
            },
            () -> {
                User newUser = User.builder()
                        .email(email)
                        .fullName(name)
                        .profilePicture(picture)
                        .role(Role.CUSTOMER)
                        .provider("GOOGLE")
                        .providerId(oauthUser.getName())
                        .createdAt(LocalDateTime.now())
                        .updatedAt(LocalDateTime.now())
                        .build();
                userRepository.save(java.util.Objects.requireNonNull(newUser));
            }
        );

        String token = jwtUtils.generateJwtToken(authentication);

        String targetUrl = UriComponentsBuilder.fromUriString(jwtProperties.getFrontendUrl() + "/auth/callback")
                .queryParam("token", token)
                .build().toUriString();

        response.sendRedirect(targetUrl);
    }
}
