#version 460

in vec2 uv;
in vec3 normal;
out vec4 FragColor;

uniform mat4x4 view_matrix;

void main() {
    vec3 view_vector = -normalize(vec3(view_matrix[0][2], view_matrix[1][2], view_matrix[2][2]));
    FragColor = vec4(1.0, 0.5, 0.0, 0.0) * (dot(normal, view_vector) * 0.5 + 0.75);
}
