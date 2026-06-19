# Use official Elixir image
FROM elixir:1.18.4

# Install Node.js for Phoenix assets
RUN curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
    && apt-get install -y nodejs

# Install Hex + Rebar
RUN mix local.hex --force && mix local.rebar --force

# Set working directory
WORKDIR /app

# Cache mix deps for faster builds
COPY mix.exs mix.lock ./
RUN mix deps.get

# Copy all files
COPY . .

# Compile project
RUN mix compile

# Expose Phoenix development ports
EXPOSE 4000 4001

# Run Phoenix
CMD ["mix", "phx.server"]
