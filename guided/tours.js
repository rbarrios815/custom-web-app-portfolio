// An omitted action clicks. A number selects an option, a string types, null previews.
const tours=[
 [
 ['#inviterInput','Choose a fictional party',1],['#rsvpButton','Save the RSVP'],
 ['[onclick="openGuestDialog()"]','Bring a guest'],['#guestNameInput','Choose a guest',2],
 ['[name=guestAge][value="10-"]','Count younger guests'],['#saveGuestButton','Add to the party'],
 ['[onclick="openDishDialog()"]','Claim a dish'],['[name=dishChoice][value="Salad"]','Bring salad'],['#saveDishButton','Update the menu'],
 ['[onclick="openNiceListDialog()"]','Check the guest list'],['#niceListDialog .button-secondary','Back to the party'],
 ['[onclick="openFoodDialog()"]','Review the dish lineup'],['#foodDialog .button-secondary','Close the menu'],
 ['[onclick="openDetailsDialog()"]','Find event details'],['#detailsDialog .button-secondary','Return to the invitation']
 ],
 [
 ['[data-response=Maybe]','Mark a tentative RSVP'],['[data-response^="Can"]','Decline the invitation'],['#reset','Start over'],['[data-response=Going]','Confirm attendance'],
 ['#name','Pick a guest',1],['#adults','Count adults',1],['#kids','Include children',1],['#dish','Claim a side','Mashed potatoes'],['#notes','Include a note',1],
 ['#save','Save this sample RSVP'],['#potluck','Check the potluck list',null],['[onclick="openGuestList()"]','See all replies'],['#guestDialog button','Close guest list'],
 ['[onclick="downloadCalendar()"]','Add the date to a calendar',null],['[onclick="copyLink()"]','Share the invitation',null]
 ],
 [
 ['#name','Pick a volunteer',2],['#date','Schedule a delivery',3],['#mealType','Choose dinner','Dinner'],['#deliveryTime','Set a delivery time',4],
 ['.preference-box','Check favorite orders',null],['#food','Select a meal',1],['#notes','Add a note',2],['#submitButton','Sign up for dinner'],['#schedule','Check the schedule',null],
 ['#name','Try another volunteer',3],['#date','Pick another day',5],['#mealType','Send a gift card','Gift Card'],['#giftCardAmount','Select a sample amount',2],['#food','Choose the gift',4],['#submitButton','Add a gift'],['#schedule','Review both sign-ups',null]
 ],
 [
 ['#favorites-heading','Check family favorites',null],['#name','Choose a helper',2],['#date','Check tomorrow',1],['#type','See how conflicts are flagged','Dinner'],['#slot-hint','This slot is already taken',null],
 ['#date','Choose an open day',4],['#item','Choose a meal',1],['#time','Pick a time',5],['#note','Add delivery notes',2],['#submit','Reserve dinner'],['#entries','Check upcoming deliveries',null],
 ['#name','Choose another helper',3],['#date','Select a day',5],['#type','Offer a gift card','Gift Card'],['#amount','Set an amount',1],['#item','Choose a gift',4],['#submit','Add a gift'],['#refresh','Refresh the schedule']
 ],
 [
 ['#title','Capture a task','Label the fiction shelf'],['#minutes','Estimate effort',1],['#repeat','Repeat weekly',1],['#add','Add to today'],
 ['#sort','Find quick wins',1],['#clock2','Start a focus timer'],['#clock2','Pause and keep elapsed time'],['#task2 .check','Finish printing signs'],
 ['#task4 .unlock','Clear a dependency'],['#task4 .move','Postpone until tomorrow',2],['#v2','Look through the backlog'],['#task6 .move','Bring bookmarks into today',1],
 ['#v0','Return to today'],['#task6 .move','Choose a custom date',4],['#task6 input','Schedule three days ahead','date'],['#task7 .check','Finish a weekly task'],['#v3','See the next occurrence'],['#search','Search across dates','signs'],['#v4','Review completed work'],['#task2 .check','Reopen a task'],
 ['#v1','Check tomorrow’s list'],['#plan summary','Review tomorrow’s workload'],['#preview','Check the time budget',null]
 ]
];
