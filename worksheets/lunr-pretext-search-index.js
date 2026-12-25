var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "frontmatter",
  "level": "1",
  "url": "frontmatter.html",
  "type": "Front Matter",
  "number": "",
  "title": "Front Matter",
  "body": "  Mathematics Department Fort Lewis College  Last Updated:       "
},
{
  "id": "MondayWeek1",
  "level": "1",
  "url": "MondayWeek1.html",
  "type": "Handout",
  "number": "",
  "title": "Monday Week 1",
  "body": " Monday Week 1  Geometry and Metrics   The reading assignment is due at the beginning of class Wednesday. The homework assignment is due on Canvas at midnight on Friday.    Reading Assignment  Read the following sections in the textbook:   Read 1.E. Note the definition of an isometry.   Consider the following functions: Decide which of these functions are isometries from the real line to itself with the standard metric. Justify your answers in a way that would convince a skeptical classmate.      Homework Assignment  Complete the following problems from the textbook:    1.3c. To show the triangle inequality, follow the hint in the back of the book.   Additional Part: Draw a couple of pictures to illustrate what measures between two points in the plane.    1.4. Hint: The book says to add four triangle inequalities together. To figure out the four, the following diagram is useful:     A=(0,0)  B=(4,0.5)  P=(1,3)  Q=(3.5,2.5)        A  B  P  Q          "
},
{
  "id": "MondayWeek1-5-3-1-2",
  "level": "2",
  "url": "MondayWeek1.html#MondayWeek1-5-3-1-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Additional Part: "
},
{
  "id": "MondayWeek1-5-3-2-1",
  "level": "2",
  "url": "MondayWeek1.html#MondayWeek1-5-3-2-1",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Hint: "
},
{
  "id": "WednesdayWeek1",
  "level": "1",
  "url": "WednesdayWeek1.html",
  "type": "Handout",
  "number": "",
  "title": "Wednesday Week 1",
  "body": " Wednesday Week 1  Isometries and Motions   The reading assignment is due at the beginning of class Friday. The homework assignment is due on Canvas at midnight on Monday.    Reading Assignment  Read the following sections in the textbook:   Read definition 1.9 in the book again. Use a picture to explain (it does not need to be a formal proof) why a line in with the Euclidean metric must be a line in the \"normal\" sense.     Homework Assignment  Complete the following problems from the textbook:    1.5 (You may need to look up the definition of injective.)    1.7 Hint: Use the map defined in the back of the book. To show it preserves distance, you will need to consider cases, e.g. and , etc.     "
},
{
  "id": "WednesdayWeek1-5-3-2-1",
  "level": "2",
  "url": "WednesdayWeek1.html#WednesdayWeek1-5-3-2-1",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Hint: "
},
{
  "id": "FriWeek1",
  "level": "1",
  "url": "FriWeek1.html",
  "type": "Handout",
  "number": "",
  "title": "Friday Week 1",
  "body": " Friday Week 1  Lines are Just \"Normal Lines\"   In the homework, which we will start in class, we will show that lines in with the Euclidean metric are just \"normal\" lines. The reading assignment is due at the beginning of class Monday. The homework assignment is due on Canvas at midnight on Wednesday.    Reading Assignment  Read the following sections in the textbook:   Read 1.F.   What is the difference between a line, a segment, and a ray?      Homework Assignment  Here we will show that lines in with the Euclidean metric are just \"normal\" lines.    First we must show the following lemma: If , , and are distinct points in , then implies , , and are collinear.     Let , , , and . Show that        Do algebra with the equation in the previous part to show that implies . Use this to show that       Use the previous part to show that implies . Use this to show that , , and are collinear. Hint: There are two cases to consider: and . In the former, the line is vertical. In the latter, you can divide by to show that the slope of is equal to the slope of . In either case, you can conclude that , , and are collinear. Indeed, you should write down the equation of the line through and and show that is on that line.      "
},
{
  "id": "FriWeek1-5-3",
  "level": "2",
  "url": "FriWeek1.html#FriWeek1-5-3",
  "type": "Checkpoint",
  "number": "1",
  "title": "",
  "body": "  First we must show the following lemma: If , , and are distinct points in , then implies , , and are collinear.     Let , , , and . Show that        Do algebra with the equation in the previous part to show that implies . Use this to show that       Use the previous part to show that implies . Use this to show that , , and are collinear. Hint: There are two cases to consider: and . In the former, the line is vertical. In the latter, you can divide by to show that the slope of is equal to the slope of . In either case, you can conclude that , , and are collinear. Indeed, you should write down the equation of the line through and and show that is on that line.    "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
