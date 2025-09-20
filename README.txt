Angular Dashboard - Project Stub
=================================

This archive contains `src/` files (app source + assets) for the Angular dashboard we discussed.

How to use
1. Make sure you have Node.js (>=16) and Angular CLI installed:
   npm i -g @angular/cli

2. Create a fresh Angular app (this will create a full package.json and angular.json):
   ng new angular-dashboard --routing=false --style=css
   cd angular-dashboard

3. Remove the generated `src/` folder and replace it with the contents of this archive's `src/`.
   (Make a backup if you want.)

4. Install any dependencies (the generated project will already have them). Then run:
   ng serve --open

Notes
- This stub includes the full `src/app` implementation (components, service, models) and `src/assets/dashboard.json`.
- If you want a direct runnable zip (with angular.json and node_modules) I can generate that too, but it's large. This approach keeps the repo small and lets Angular CLI set up a correct environment.
