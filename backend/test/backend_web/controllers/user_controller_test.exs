defmodule BackendWeb.UserControllerTest do
  use BackendWeb.ConnCase

  import Backend.AccountsFixtures
  alias Backend.Accounts.User

  @create_attrs %{
    username: "someuser",
    email: "user@example.com",
    password: "some password"
  }
  @update_attrs %{
    username: "updateduser",
    email: "updated@example.com",
    password: "updated password"
  }
  @invalid_attrs %{username: nil, email: nil, password: nil}

  setup %{conn: conn} do
    {:ok, conn: put_req_header(conn, "accept", "application/json")}
  end

  describe "index" do
    test "lists all users", %{conn: conn} do
      conn = get(conn, ~p"/api/users")
      assert json_response(conn, 200)["data"] == []
    end
  end

  describe "create user" do
    test "renders user when data is valid", %{conn: conn} do
      conn = post(conn, ~p"/api/users", user: @create_attrs)
      assert %{"id" => id} = json_response(conn, 201)["data"]

      conn = get(conn, ~p"/api/users/#{id}")

      assert %{
               "id" => ^id,
               "email" => "user@example.com",
               "username" => "someuser"
             } = json_response(conn, 200)["data"]
    end

    test "renders errors when data is invalid", %{conn: conn} do
      conn = post(conn, ~p"/api/users", user: @invalid_attrs)
      assert json_response(conn, 422)["errors"] != %{}
    end
  end

  describe "update user" do
    setup [:create_user]

    test "renders user when data is valid", %{conn: conn, user: %User{id: id} = user} do
      conn = put(conn, ~p"/api/users/#{user}", user: @update_attrs)
      assert %{"id" => ^id} = json_response(conn, 200)["data"]

      conn = get(conn, ~p"/api/users/#{id}")

      assert %{
               "id" => ^id,
               "email" => "updated@example.com",
               "username" => "updateduser"
             } = json_response(conn, 200)["data"]
    end

    test "renders errors when data is invalid", %{conn: conn, user: user} do
      conn = put(conn, ~p"/api/users/#{user}", user: @invalid_attrs)
      assert json_response(conn, 422)["errors"] != %{}
    end
  end

  describe "delete user" do
    setup [:create_user]

    test "deletes chosen user", %{conn: conn, user: user} do
      conn = delete(conn, ~p"/api/users/#{user}")
      assert response(conn, 204)

      assert_error_sent 404, fn ->
        get(conn, ~p"/api/users/#{user}")
      end
    end
  end

  describe "signup" do
    test "registers a user with nested user params", %{conn: conn} do
      conn = post(conn, ~p"/api/signup", user: @create_attrs)

      assert %{
               "email" => "user@example.com",
               "username" => "someuser"
             } = json_response(conn, 201)["data"]
    end

    test "registers a user with flat params and maps name to username", %{conn: conn} do
      conn =
        post(conn, ~p"/api/signup", %{
          name: "nameduser",
          email: "named@example.com",
          password: "some password"
        })

      assert %{
               "email" => "named@example.com",
               "username" => "nameduser"
             } = json_response(conn, 201)["data"]
    end

    test "renders errors when signup data is invalid", %{conn: conn} do
      conn = post(conn, ~p"/api/signup", user: @invalid_attrs)
      assert json_response(conn, 422)["errors"] != %{}
    end
  end

  describe "login" do
    setup [:create_user]

    test "renders user when credentials are valid", %{conn: conn, user: user} do
      conn = post(conn, ~p"/api/login", email: user.email, password: "some password")

      assert %{
               "id" => user.id,
               "email" => user.email,
               "username" => user.username
             } == json_response(conn, 200)["data"]
    end

    test "renders unauthorized when credentials are invalid", %{conn: conn, user: user} do
      conn = post(conn, ~p"/api/login", email: user.email, password: "wrong password")

      assert %{"detail" => "Invalid email or password"} =
               json_response(conn, 401)["errors"]
    end
  end

  defp create_user(_) do
    user = user_fixture()

    %{user: user}
  end
end
