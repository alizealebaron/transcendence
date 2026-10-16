backend/src/routes/authentification/login.js
    Invalid field: name is required.
    Invalid field: password is required.
    Invalid Username.
    Invalid Password.
    Could not generate a session token.
    Token registration failed.
    Connected as "+valid_user.user_name+". Welcome in showdown!

backend/src/routes/authentification/register.js
    Invalid field: name is required.
    Invalid field: email is required.
    Invalid field: password is required.
    Created user: "+user_showdown.user_name
    An unexpected error occurred.
    Name is already used.
    Email is already used.
    Availability check failed.

backend/src/routes/friends/send_request.js
    Id must be a integer.
    User lookup failed.
    User not found.
    You cannot send a friend request to yourself.
    Friend relation lookup failed.
    You are already friends.
    You have already sent a friend request.
    Friend request Failed.
    Friend request accepted.
    Friend request Failed.
    Friend request sent.
    Unexpected friend state error.

backend/src/routes/profile/get.js
    Profile retrieval failed.
    User not found.
    User found.

backend/src/routes/profile/patch.js
    Invalid field, name must be non-empty.
    Invalid field, email must be non-empty.
    Invalid field, password must be non-empty.
    No valid field to update.
    Valid changes.
    Profile updated.
    E-mail or Username already exist.
    Profile update failed.

backend/src/routes/profile/put.js
    Retrieve user infos failed.
    Invalid field, name must be non-empty.
    Invalid field, email must be non-empty.
    Invalid field, password must be non-empty.
    No valid field to update.
    Valid changes.
    Profile updated.
    E-mail or Username already exist.
    Profile update failed.

backend/src/utils/validators.js
    Invalid password, must contain at least 1 lowercase letter.
    Invalid password, must contain at least 1 uppercase let.
    Invalid password, must contain at least 1 number.
    Invalid password, password is too short, must be at least 8 characters.
    Valid Password.
    Invalid Email.
    Valid Email.
    Invalid name, must be at most 30 characters.
    Valid Name.

backend/src/routes/friends/list_requests.js
    User lookup failed.
    User not found.
    Friend requests found.

backend/src/routes/friends/accept_requests.js
    Id must be a integer.
    User lookup failed.
    User not found.
    You cannot add yourself as a friend.
    There are no pending friend requests.
    You are already friends with this person.
    The friendship failed.
    Congratulations, you are friends.
    Unexpected friend state error.