FROM node:20

WORKDIR /myapp

COPY . .

RUN npm install

RUN npm run build

EXPOSE 3000

EXPOSE 4000

CMD sh -c "npm run server-json & npm run start"