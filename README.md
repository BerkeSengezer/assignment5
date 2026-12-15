# React Product Dashboard

Run `npm install` and `npm run dev`; use `npm run build` to create a production build. The app uses Vite, functional components, `useState`, props, list rendering, a stable key, conditional rendering and `children` composition. Product data is static, as requested. `src/App.jsx` owns the two pieces of state; `src/components/` contains reusable display components.

The main implementation concern was keeping the input controlled and the product list controlled entirely by React state. No API calls, effects, context, reducers, or UI libraries are used. Do not add `node_modules/` to Git.
