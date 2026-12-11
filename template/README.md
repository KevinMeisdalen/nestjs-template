<div align="center">

# NESTJS STARTER

### Minimal API foundation

`GET /` → Hello World &nbsp;·&nbsp; `GET /docs` → Swagger UI

</div>

This is the runnable application copied by the outer npm package. It has one
small endpoint and Swagger UI.

## Run it

Run these commands from this `template/` directory:

```bash
npm install
npm run dev
```

`GET /` returns:

```json
{ "message": "Hello World" }
```

Open Swagger UI at <http://localhost:3000/docs>.

## What the folders and files do

| Path | Purpose |
| --- | --- |
| `package.json` | Dependencies and commands for this starter |
| `tsconfig.json` | TypeScript compiler settings |
| `nest-cli.json` | Nest source location and Swagger compiler plugin |
| `src/` | Application source code |
| `src/main.ts` | Creates the Nest application and starts Swagger |
| `src/app.module.ts` | Registers application controllers |
| `src/controllers/` | HTTP controllers; add endpoint controllers here |
| `src/controllers/root.controller.ts` | The current `GET /` endpoint |
| `src/docs/swagger.ts` | Keeps Swagger setup separate from the app bootstrap |
| `dist/` | Compiled output created by `npm run build` |

## Add an endpoint

Create `src/controllers/hello.controller.ts`:

```ts
import { Controller, Get } from '@nestjs/common';

@Controller('hello')
export class HelloController {
  @Get()
  getHello(): { message: string } {
    return { message: 'Hello World' };
  }
}
```

Register it in `src/app.module.ts`:

```ts
import { HelloController } from './controllers/hello.controller';
import { RootController } from './controllers/root.controller';

@Module({
  controllers: [RootController, HelloController],
})
export class AppModule {}
```

Restart `npm run dev` if needed. NestJS and the Swagger setup discover the
registered controller automatically, so `GET /hello` appears at `/docs`.

For request bodies, create a DTO class and accept it with `@Body()`. Add
validation packages and a `ValidationPipe` when runtime validation is needed.
