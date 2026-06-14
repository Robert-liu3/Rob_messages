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


end
