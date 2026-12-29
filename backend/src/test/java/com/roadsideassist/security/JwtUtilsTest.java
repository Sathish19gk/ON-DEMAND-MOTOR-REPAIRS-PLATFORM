package com.roadsideassist.security;

import com.roadsideassist.config.JwtProperties;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.test.util.ReflectionTestUtils;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class JwtUtilsTest {

    private JwtUtils jwtUtils;

    @BeforeEach
    void setUp() {
        JwtProperties properties = new JwtProperties();
        properties.setJwtSecret("test-only-secret-key-with-at-least-32-characters");
        properties.setJwtExpirationMs(60_000);
        jwtUtils = new JwtUtils();
        ReflectionTestUtils.setField(jwtUtils, "jwtProperties", properties);
    }

    @Test
    void generatedTokenIsValidAndCarriesSubject() {
        Authentication authentication =
                new UsernamePasswordAuthenticationToken("user@example.com", null);
        String token = jwtUtils.generateJwtToken(authentication);
        assertTrue(jwtUtils.validateJwtToken(token));
        assertEquals("user@example.com", jwtUtils.getUserNameFromJwtToken(token));
    }

    @Test
    void invalidTokenIsRejected() {
        assertFalse(jwtUtils.validateJwtToken("not-a-real-token"));
    }
}
