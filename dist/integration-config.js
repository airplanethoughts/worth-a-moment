/* Public OAuth application identifier only. Never put a client secret or token here. */
(function(root){
  const productionReview=new URLSearchParams(root.location.search).get('google_oauth')==='production-review';
  root.WamIntegrationConfig=Object.freeze({
    productionReview,
    googleClientId:productionReview
      ?'589325865207-2mpk6qmbv0uc9b9dr5fino3mvp9v02qm.apps.googleusercontent.com'
      :'162796349873-22g40gnj9i6roko9ro4jjptvsj4jp6uo.apps.googleusercontent.com'
  });
})(window);
