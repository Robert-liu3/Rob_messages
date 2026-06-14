defmodule Backend.Accounts do
  @moduledoc """
  The Accounts context.
  """

  import Ecto.Query, warn: false
  alias Backend.Repo

  alias Backend.Accounts.User

  # ===== READ FUNCTIONS =====

  @doc "Returns the list of users."
  def list_users do
      Repo.all(User)
  end

  @doc "Gets a single user by ID. Raises if not found."
  def get_user!(id), do: Repo.get!(User, id)

  @doc "Gets a single user by ID. Returns nil if not found."
  def get_user(id), do: Repo.get(User, id)

  @doc "Gets a user by email."
  def get_user_by_email(email) when is_binary(email) do
    Repo.get_by(User, email: email)
  end

  @doc "Gets a user by username."
  def get_user_by_username(username) when is_binary(username) do
    Repo.get_by(User, username: username)
  end

  # ===== CREATE / SIGNUP =====

  @doc "Registers a new user (signup)."
  def register_user(attrs) do
    %User{}
    |> User.changeset(attrs)
    |> Repo.insert()
  end

  @doc "Creates a new user."
  def create_user(attrs), do: register_user(attrs)

  # ===== UPDATE =====

  @doc "Updates a user."
  def update_user(%User{} = user, attrs) do
    user
    |> User.changeset(attrs)
    |> Repo.update()
  end

  # ===== DELETE =====

  @doc "Deletes a user."
  def delete_user(%User{} = user) do
    Repo.delete(user)
  end

  # ===== AUTHENTICATION / LOGIN =====

  @doc """
  Authenticates a user by email and password.
  Returns {:ok, user} if valid, {:error, :invalid_credentials} otherwise.
  """
  def authenticate_user(email, password) do
    user = get_user_by_email(email)

    cond do
      user && Bcrypt.verify_pass(password, user.password_hash) ->
        {:ok, user}

      user ->
        {:error, :invalid_credentials}

      true ->
        # Prevent timing attacks by running a dummy hash check
        Bcrypt.no_user_verify()
        {:error, :invalid_credentials}
    end
  end

  @doc "Returns a changeset for tracking user changes (useful for forms)."
  def change_user(%User{} = user, attrs \\ %{}) do
    User.changeset(user, attrs)
  end
end
