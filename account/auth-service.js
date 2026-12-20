/* Server-backed viewer accounts. Passwords never enter browser storage. */
var AuthService = (function () {
  var current = null;
  function request(path, method, body) {
    var headers = { "X-Requested-With": "cx-viewer" };
    if (body !== undefined) headers["Content-Type"] = "application/json";
    return fetch("/api/" + path, {
      method: method || "GET",
      credentials: "same-origin",
      headers: headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    }).then(function (response) {
      return response.text().then(function (text) {
        var data = {};
        try {
          data = text ? JSON.parse(text) : {};
        } catch (error) {
          data = {};
        }
        if (!response.ok) {
          if (response.status === 404 || response.status === 405 || response.status === 501)
            throw new Error(
              "Account server nahi mila. Local use ke liye Node server chalao aur http://localhost:3000 kholo; deployed site ko Node server URL se kholo. Live Server/GitHub Pages se login nahi chalega.",
            );
          throw new Error(data.error || "Server request nahi ho saki.");
        }
        return data;
      });
    });
  }
  function fail(error) {
    return {
      ok: false,
      error:
        error instanceof TypeError
          ? "Account server se connection nahi hua. Node server chalao aur usi website URL se dobara try karo."
          : error.message || "Server request nahi ho saki.",
    };
  }
  var ready = request("me").then(function (user) {
    current = user;
  }).catch(function (error) {
    if (error.message !== "Login zaroori hai.") console.error("CINEMIX account service:", error);
    current = null;
  });
  return {
    provider: "server",
    ready: ready,
    currentUser: function () { return current; },
    signup: function (details) {
      return request("signup", "POST", details).then(function () {
        return { ok: true };
      }).catch(fail);
    },
    login: function (details) {
      return request("login", "POST", {
        identifier: details.identifier,
        password: details.password,
        remember: details.remember === true,
      }).then(function (result) {
        current = result.user;
        return { ok: true, user: current };
      }).catch(fail);
    },
    logout: function () {
      return request("logout", "POST").then(function () {
        current = null;
      });
    },
    updateProfile: function (patch) {
      return request("profile", "POST", patch).then(function (user) {
        current = user;
        return { ok: true, user: user };
      }).catch(fail);
    },
    changePassword: function (currentPassword, newPassword) {
      return request("password", "POST", {
        currentPassword: currentPassword,
        newPassword: newPassword,
      }).then(function () {
        current = null;
        return { ok: true };
      }).catch(fail);
    },
    requestPasswordReset: function () {
      return Promise.resolve({
        ok: false,
        message: "Password reset email abhi configure nahi hai. Admin se sampark karein.",
      });
    },
    deleteAccount: function (password) {
      return request("account", "DELETE", { password: password }).then(function () {
        current = null;
        return { ok: true };
      }).catch(fail);
    },
  };
})();
