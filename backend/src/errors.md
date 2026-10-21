*Toutes les erreurs possible dans le back pour faciliter les traductions au front.*
# backend/src/routes

## backend/src/routes/authentification

### <u> backend/src/routes/authentification/login.js </u>
    - Invalid field: name is required.
    - Invalid field: password is required.
    - Invalid Username.
    - Invalid Password.
    - Could not generate a session token.
    - Token registration failed.
    - Connected as "+valid_user.user_name+" Welcome in showdow

### <u> backend/src/routes/authentification/logout.js </u>
    - Token deletion failed.
    - See you soon.


### <u> backend/src/routes/authentification/register.js </u>
    - Invalid field: name is required.
    - Invalid field: email is required.
    - Invalid field: password is required.
    - Created user: "+user_showdown.user_name
    - An unexpected error occurred.
    - Name is already used.
    - Email is already used.
    - Availability check failed.
#

## backend/src/routes/friends

### <u> backend/src/routes/friends/requests/accept.js </u>
    - You cannot add yourself as a friend.
    - There are no pending friend requests.
    - You are already friends with this person.
    - The friendship failed.
    - Congratulations, you are friends.
    - Unexpected friend state error.

### <u> backend/src/routes/friends/requests/decline.js </u>
    - You cannot add yourself as a friend.
    - There are no pending friend requests.
    - You are friends with this person.
    - The friend request could not be declined.
    - Congratulations, you are NOT friends.
    - Unexpected friend state error.

### <u> backend/src/routes/friends/requests/list.js </u>
    - User lookup failed.
    - User not found.
    - Friend requests found.

### <u> backend/src/routes/friends/requests/sent.js </u>
    - You cannot send a friend request to yourself.
    - Friend relation lookup failed.
    - You are already friends.
    - You have already sent a friend request.
    - Friend request Failed.
    - Friend request accepted.
    - Friend request Failed.
    - Friend request sent.
    - Unexpected friend state error.

### <u> backend/src/routes/friends/delete.js </u>

**JE TIENS A C'EST TRADUCTIONS PRECISES.**\
<u> Version fr: </u>
```
Salut, connais tu la schizophrenie ? Si non, la schozophrenie c'est est une maladie psychiatrique qui altère la perception de la réalité, la pensée, les émotions et le comportement. Un de c'est principaux symptomes est d'avoir des hallucinations, comme entendre des voix. Si tu penses que tu peux ne pas etre ami avec toi, peut etre que tu est un peu schizophrene. Penses a consulté, ou tu peux aussi appeler le 0 800 235 236 ou aussi le 3114 pour demander de l'aide. Pense un peu à toi et ne te met pas les autres ou toi meme en danger. Et si tu connais quelqu'un qui est potentiellement atteint de schizophrenie, tu peux appeler l'Unafam au 01 42 63 03 03 pour demander conseil et aider cette personne.
```

<u> Version en: </u>
```
Hi, are you familiar with schizophrenia? If not, schizophrenia is a psychiatric condition that alters one’s perception of reality, as well as one’s thoughts, emotions, and behavior. One of its primary symptoms involves experiencing hallucinations, such as hearing voices. If you feel as though you might not be on good terms with yourself, it is possible that you could be experiencing some form of schizophrenia. Please consider seeking a professional consultation; you can also call 0800 1111 or 116 123 to ask for help. Take care of yourself, and ensure that you do not put yourself or others in danger. Furthermore, if you know someone who might be living with schizophrenia, you can call 0300 5000 927 to seek advice and find ways to support that person.
```

<u> Version espagnole: </u>
```
    - Hola, ¿conoces la esquizofrenia? Si no es así, la esquizofrenia es una enfermedad psiquiátrica que altera la percepción de la realidad, el pensamiento, las emociones y el comportamiento. Uno de sus síntomas principales es experimentar alucinaciones, como escuchar voces. Si sientes que no puedes ser amigo de ti mismo, tal vez seas un poco esquizofrénico. Considera consultar a un especialista; también puedes llamar al 900 20 20 10 o al 024 para pedir ayuda. Cuídate y asegúrate de no ponerte en peligro a ti mismo ni a los demás. Y si conoces a alguien que podría padecer esquizofrenia, puedes llamar al 913 612 760 para pedir asesoramiento y ayudar a esa persona.
```

<u> Version allemande: </u>
```
Hallo, kennst du Schizophrenie? Falls nicht: Schizophrenie ist eine psychiatrische Erkrankung, die die Wahrnehmung der Realität, das Denken, die Gefühle und das Verhalten verändert. Eines der Hauptsymptome sind Halluzinationen, wie zum Beispiel das Hören von Stimmen. Wenn du das Gefühl hast, nicht mit dir selbst im Reinen zu sein – oder dir selbst quasi nicht „befreundet“ gegenüberstehst –, könnte es sein, dass du Anzeichen einer Schizophrenie zeigst. Überlege dir, ob du ärztliche oder therapeutische Hilfe in Anspruch nehmen solltest. Du kannst dich auch an die Nummern 116 111 oder 0800 111 0 111 wenden, um Unterstützung zu erhalten. Achte gut auf dich und bringe weder andere noch dich selbst in Gefahr. Falls du jemanden kennst, der möglicherweise an Schizophrenie leidet, kannst du unter der Nummer 0800 111 0550 Rat einholen und dieser Person helfen.
```

<u> Version zoulou: </u>
```
Sawubona, ingabe uyazi ukuthi yini i-schizophrenia? Uma ungazi, i-schizophrenia yisimo sempilo yengqondo esishintsha indlela umuntu abona ngayo iqiniso, kanye nemicabango yakhe, imizwa, nokuziphatha kwakhe. Esinye sezimpawu zayo eziyinhloko ukuba nemibono noma imizwa engekho eqinisweni (hallucinations), njengokuzwa amazwi angazwakali kwabanye. Uma uzizwa sengathi awuzwani kahle nawe uqobo, kungenzeka ukuthi uhlangabezana nohlobo oluthile lwe-schizophrenia. Cabanga ukuthola usizo kuchwepheshe, noma ungashayela ku-0800 567 567 ukuze ucele usizo. Sicela uzinakekele, futhi uqinisekise ukuthi awuzibeki wena noma abanye engozini. Ngaphezu kwalokho, uma wazi umuntu okungenzeka ukuthi uhlushwa yi-schizophrenia, ungashayela ku-0800 456 789 ukuze uthole izeluleko zokusiza lowo muntu.
```

### <u> backend/src/routes/friends/list.js </u>
    - User lookup failed.
    - User not found.
    - Friend list found.

#

## backend/src/routes/profile

### <u> backend/src/routes/profile/get.js </u>
    - Id must be a number.
    - Profile retrieval failed.
    - User not found.
    - User found.

### <u> backend/src/routes/profile/patch.js </u>
    - Invalid field, name must be non-empty.
    - Invalid field, email must be non-empty.
    - Invalid field, password must be non-empty.
    - No valid field to update.
    - Valid changes.
    - Profile updated.
    - E-mail or Username already exist.
    - Profile update failed.

### <u> backend/src/routes/profile/put.js </u>
    - Retrieve user infos failed.
    - Invalid field, name must be non-empty.
    - Invalid field, email must be non-empty.
    - Invalid field, password must be non-empty.
    - No valid field to update.
    - Valid changes.
    - Profile updated.
    - E-mail or Username already exist.
    - Profile update failed.

### <u> backend/src/routes/profile/avatar.js </u>
    - Unsupported file type.
    - Avatar changed.
    - Request must be multipart/form-data.
    - No file uploaded.
    - File read.
    - Avatar save failed.
    - Avatar saved.
    - User not found.
    - Avatar update failed.
    - Avatar updated.

### <u> backend/src/routes/profile/delete.js </u>
    - User deletion failed.
    - User has been deleted.
    - Unexpected error while deleting the user.


#
# backend/src/utils

### <u> backend/src/utils/get_relation.js </u>


### <u> backend/src/utils/id_check.js </u>
    - Id must be a integer.
    - User lookup failed.
    - User not found.
    - User found.


### <u> backend/src/utils/middleware.js </u>
    - Missing Authorization header.
    - Invalid Authorization header, expected: Bearer <token>.
    - Token verification failed.
    - Invalid token.

### <u> backend/src/utils/return_result.js </u>


### <u> backend/src/utils/validators.js </u>
    - Invalid password, must contain at least 1 lowercase letter.
    - Invalid password, must contain at least 1 uppercase let.
    - Invalid password, must contain at least 1 number.
    - Invalid password, password is too short, must be at least 8 characters.
    - Valid Password.
    - Invalid Email.
    - Valid Email.
    - Invalid name, must be at most 30 characters.
    - Valid Name.


### <u> backend/src/utils/avatars.js </u>
    - Nothing to delete.
    - Avatar remove failed.
    - Avatar removed.

#

