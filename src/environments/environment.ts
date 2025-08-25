// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  apiUrl: "https://localhost:7282/api",
  clienteId: "2324918B-C528-4741-ACA0-7F014E7DA4C7",
  encryption: "c3b77d25ff761ed4",
  iv: [
    201, 0, 216, 242, 15, 189, 183, 123, 53, 73, 115, 46, 215, 252, 240, 111,
  ],
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negatlurive impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
