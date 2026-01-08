import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";

async function start() {
  const PORT = process.env.PORT || 3000;

  const app = await NestFactory.create(AppModule, {
    // logger: ["error", "warn"],
  });
  app.setGlobalPrefix("api");

  // CORS configuration
  app.enableCors({
    origin: "http://localhost:5173",
    credentials: true,
  });

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle("Airport API")
    .setDescription("API for managing flights and users")
    .setVersion("1.0")
    .addTag("flights", "Flight management endpoints")
    .addTag("users", "User management endpoints")
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("api/docs", app, document);

  await app.listen(PORT, () => {
    console.log(`Server started at http://localhost:${PORT}/api`);
    console.log(`Swagger docs available at http://localhost:${PORT}/api/docs`);
  });
}
start();
