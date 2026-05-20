const { app } = require('./app');

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`simple-node-prometheus-api listening on port ${port}`);
});
