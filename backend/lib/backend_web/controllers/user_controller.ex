defmodule BackendWeb.UserController do
  use BackendWeb, :controller

  alias Backend.Accounts
  alias Backend.Accounts.User

  action_fallback BackendWeb.FallbackController

  def index(conn, _params) do
    users = Accounts.list_users()
    render(conn, :index, users: users)
  end

  def create(conn, %{"user" => user_params}) do
    with {:ok, %User{} = user} <- user_params |> normalize_user_params() |> Accounts.create_user() do
      conn
      |> put_status(:created)
      |> put_resp_header("location", ~p"/api/users/#{user}")
      |> render(:show, user: user)
    end
  end

  def signup(conn, %{"user" => user_params}) do
    create(conn, %{"user" => user_params})
  end

  def signup(conn, user_params) do
    create(conn, %{"user" => user_params})
  end

  def login(conn, %{"user" => %{"email" => email, "password" => password}}) do
    login(conn, %{"email" => email, "password" => password})
  end

  def login(conn, %{"email" => email, "password" => password}) do
    with {:ok, %User{} = user} <- Accounts.authenticate_user(email, password) do
      render(conn, :show, user: user)
    end
  end

  def show(conn, %{"id" => id}) do
    user = Accounts.get_user!(id)
    render(conn, :show, user: user)
  end

  def update(conn, %{"id" => id, "user" => user_params}) do
    user = Accounts.get_user!(id)

    with {:ok, %User{} = user} <- Accounts.update_user(user, normalize_user_params(user_params)) do
      render(conn, :show, user: user)
    end
  end

  def delete(conn, %{"id" => id}) do
    user = Accounts.get_user!(id)

    with {:ok, %User{}} <- Accounts.delete_user(user) do
      send_resp(conn, :no_content, "")
    end
  end

  defp normalize_user_params(%{"name" => name} = attrs) do
    Map.put_new(attrs, "username", name)
  end

  defp normalize_user_params(attrs), do: attrs
end
