package com.example.VoVanPhuc_2123110432.config;

import com.example.VoVanPhuc_2123110432.service.impl.CustomUserDetailsService;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.*;
import org.springframework.security.authentication.*;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.*;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtFilter jwtFilter;
    private final CustomUserDetailsService userDetailsService;

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                // ✅ Cho phép CORS để fix lỗi "CORS policy" với React
                .cors().and()
                .csrf().disable()
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/api/auth/**", "/uploads/**").permitAll()
                        .requestMatchers("/api/cart-items/all").hasRole("ADMIN")
                        .requestMatchers("/api/cart-items/**").hasAnyRole("USER", "ADMIN")
                        .requestMatchers("/api/orders/**").hasAnyRole("USER", "ADMIN")
                        // .requestMatchers("/api/users/**").hasRole("ADMIN")
                        .requestMatchers("/api/users/all").hasRole("ADMIN") // Chỉ ADMIN xem danh sách tất cả
                        .requestMatchers("/api/users/{id}").hasAnyRole("ADMIN", "USER") // Cả ADMIN và USER được xem
                                                                                        // theo ID
                        .requestMatchers("/api/users/update/**").hasAnyRole("ADMIN", "USER") // Cho phép update
                        .requestMatchers("/api/users/**").hasRole("ADMIN")
                        .requestMatchers("/api/banners", "/api/banners/**").permitAll() // ✅ Đặt lên trên
                        .requestMatchers("/api/banners/create", "/api/banners/update/**", "/api/banners/delete/**")
                        .hasRole("ADMIN")

                        .requestMatchers("/api/contexts").permitAll() // Tất cả có thể GET list? Hoặc chỉ Admin mới GET
                        .requestMatchers("/api/contexts/{id}").hasAnyRole("ADMIN", "USER") // Xem chi tiết
                        .requestMatchers("/api/contexts/create").permitAll() // Gửi phàn nàn mới
                        .requestMatchers("/api/contexts/update/**", "/api/contexts/delete/**")
                        .hasRole("ADMIN")

                        .requestMatchers("/api/auth/**", "/uploads/**").permitAll()

                        .requestMatchers("/api/posts", "/api/posts/**").permitAll() // GET post

                        // Admin only
                        .requestMatchers(

                                "/api/posts/create",
                                "/api/posts/update/**",
                                "/api/posts/delete/**",
                                "/api/users/all",
                                "/api/users/**")
                        .hasRole("ADMIN")
                        // ✅ Thanh toán (Payment)
                        .requestMatchers("/api/payments/**").hasAnyRole("USER", "ADMIN")
                        .anyRequest().authenticated())
                .sessionManagement(sess -> sess.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}
