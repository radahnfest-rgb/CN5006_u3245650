const pipelines = require('./Week-02-MongoDB/pipelines.js');
const people = db.getSiblingDB('PeopleDB').getCollection('people');

for (const [title, pipeline] of Object.entries(pipelines)) {
  print(title);
  printjson(people.aggregate(pipeline).toArray());
}
