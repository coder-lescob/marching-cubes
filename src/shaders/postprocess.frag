#version 460

in vec2 uv;
out vec4 FragColor;

uniform sampler2D screenTexture;
uniform sampler2D depthTexture;

uniform mat4x4 projection_matrix;

float depth_to_linear_depth(float depth) {
    float far = projection_matrix[3][2] / (projection_matrix[2][2] + 1.0);
    float near = projection_matrix[3][2] / (projection_matrix[2][2] - 1.0);
    return (2.0 * near) / (far + near - depth * (far - near));
}

void main() {
    float aspect_ratio = 1.0 / projection_matrix[0][0] * projection_matrix[1][1];

    // compute the depth
    float depth = depth_to_linear_depth(texture(depthTexture, uv).r);

    // use the depth to blend the color
    vec3 scattering_coefficients = vec3(0.40, 0.30, 0.05) * 35.0;
    vec3 transmittance = vec3(exp(-depth * scattering_coefficients));
    vec3 color = texture(screenTexture, uv).rgb;

    vec2 screen_uv = vec2(uv.x * aspect_ratio, uv.y);
    vec3 conify = exp(-length(screen_uv - vec2(0.5 * aspect_ratio, 0.5)) * scattering_coefficients * 0.25);

    FragColor = clamp(vec4(color * transmittance * conify, 1.0), vec4(0.0, 0.0, 0.0, 0.0), vec4(1.0, 1.0, 1.0, 1.0));
}
