FROM node:22-alpine
# baseimage alpine because it is small and secure, and node:22-alpine is a lightweight Node.js image based on Alpine Linux.

WORKDIR /app
# working direcrtory is set to /app, where the application code will be copied and executed.

COPY package*.json ./
# copy package.json and package-lock.json to the working directory, which are used to install dependencies. here also used layer caching to avoid re-installing dependencies if package.json has not changed.
# RUN npm install
RUN npm ci --omit=dev
# install dependencies defined in package.json using npm.

COPY . .
# copy the rest of the application code to the working directory.

EXPOSE 8080
# expose port 8080, which is the port the application will listen on.

CMD ["node", "index"]
# command to run, here it can also be npm