#### INSTRUCTIONS FOR DEVELOPERS

###### 1. CLONE PROJECT WITH git clone url
###### 2. RUN npm install to install all dependencies and dev dependencies



PROCEDURES ARE

1. we created express and nodejs logic for create a server with typescript 
2. also created routes, controllers folders.
3. We installed prisma as a dev dependency with npm i prisma -D
4. we installed prisma client with npm i @prima/client@6.18.0 --save
5. we ran npx prisma init to install Prisma/Schema.prisma file, .env and prisma.config.ts file
6. we ran npx prisma migrate dev --name init to update or merge your schema or db with your project
7. we ran npx prisma generate to generate and update the changes from prisma/schema/prisma file.
8. we performed all create, red, update, and delete (CRUD) operation with prisma and nodejs
9. Learnt that the code is await prisma.modelName.create or await prisma.modelName.findMany and so on.
10. modelName.findMnay(), modelName.create(), modelName.update(), modelName.findUnique