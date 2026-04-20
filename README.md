# Demo SYS25D

## Installation
För att installera frontend, se till att du har Node.js installerat på datorn: https://nodejs.org/en/download

Skriv sedan i terminalen i frontend-mappen:
```shell
npm install
npm run dev
```

Starta därefter backend.

Användarnamn är `admin` och lösenord är `password123`.

## Production
- Frontend är deployad på adressen: https://bakery-frontend-838980786904.europe-north2.run.app
- Backend är deployad på adressen: https://sys25d-cuddly-sniffle-838980786904.europe-north2.run.app/weatherforecast

Glöm inte att i backend lägga till "FRONTEND_URL" som "environment variable" i build-steget i din valda deployment-miljö, så att den får rätt adress till frontend för CORS. Se rad 43 i `Program.cs`.

![Skärmdump på Environment variables i Google Cloud](docs/env_variable.jpg)

## Development
- Backend körs på http://localhost:5063
- Frontend körs på http://localhost:5173

- OpenAPI: http://localhost:5063/openapi/v1.json
- Scalar: http://localhost:5063/scalar/v1
- Tillgängliga routes: http://localhost:5063/debug/routes

## Google Cloud
1. Börja med att gå till "Cloud Run" i Google Cloud Console: https://console.cloud.google.com/run
2. Skapa sedan en koppling till ett GitHub-repo, en s.k. "Service". ![Skärmdump på GitHub Connection](docs/connect_repo.jpg)
3. Välj "Region" så att den geografiskt matchar så nära som möjligt, där "basen" för kunderna är.
4. Klicka på "Setup Cloud Build" och gör en koppling till ditt GitHub-repo och utgå från Dockerfilen. ![Skärmdump](docs/cloud_build.jpg)
5. Gå sedan till [Cloud Build](https://console.cloud.google.com/cloud-build/triggers) och skapa en trigger för när det ska deployas en ny version, t.ex. vid push till `main`-branchen för filer som ligger i `backend`-mappen, för att trigga en build av backend. Exempel nedan på hur en trigger kan se ut.

![Skärmdump på GitHub Connection](docs/trigger1.png)
![Skärmdump på GitHub Connection](docs/trigger2.jpg)

Testa sedan att göra en push/förändring till GitHub och se om actionet kickar igång.