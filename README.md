## About

#### Introduction

System based on Vue 3.0 + Element Plus

#### Tech Stack

Vue, TypeScript, Vite, Vue Router, Vuex, Sass, etc.

## Commands

```bash
# Install dependencies
$ npm install

# Development
$ npm run dev

# Build for test environment
$ npm run build:test

# Build for production environment
$ npm run build:pro
```

## Versions

- Node.js：v18.19.0
- npm：10.2.3

## Guidelines

#### Project Structure

```
|- dist                             Build output directory
|- public                           Public directory of the website
|  |- favicon.ico                   Website icon
|- src                              Source code directory
|  |- api                           Service interface
|  |- assets                        Static resources to be compiled
|     |- images                     Images
|     |- scss                       Global styles
|  |- components                    Common components
|  |- layout                        Header + leftMenu + main layout
|  |- router                        Router configuration
|     |- index                      Main view
|  |- pinia                         State management
|  |- utils                         JS Tools
|  |- views                         View
|     |- home                       Home page
|  |- App.vue                       Page entry
|  |- main.ts                       Program entry
|  |- index.html                    HTML template
```

## Link

#### Supporting Tools

- [Vue3 Chinese Documentation](https://v3.cn.vuejs.org/)
- [Vue3 Composition API](https://vue3js.cn/vue-composition-api/)
- [Vue CLI](https://cli.vuejs.org/migrating-from-v3/)
- [Vue Router](https://vue3js.cn/router4/)
- [Pinia](https://pinia.vuejs.org/zh/core-concepts/)
- [Element Plus](https://element-plus.org/zh-CN/component/overview)
