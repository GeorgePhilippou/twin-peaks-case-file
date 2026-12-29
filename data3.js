/* The film, Fire Walk with Me, and its deleted scenes (The Missing Pieces). Everything here is step 30 on the dial.
   In facts, a third value of 2 means the fact comes from a deleted scene. */
EPS.push({n:30,label:"The film",key:"Fire Walk with Me",title:"Fire Walk with Me",air:"16 May 1992, Cannes",day:"February 1988 and February 1989",by:"David Lynch and Robert Engels",dir:"David Lynch",
sum:"Two murders, a year apart. The second time, we are with Laura.",later:[],
beats:{
 "Deer Meadow, 1988":["Teresa Banks, 17, is found wrapped in plastic in Wind River. Gordon Cole sends Agents Chester Desmond and Sam Stanley, and briefs them with a dance by a woman in red called Lil.","Everything about Deer Meadow is Twin Peaks gone wrong. The sheriff is hostile, the coffee is days old, and nobody at the diner is sorry.","Stanley finds a printed T under Teresa's fingernail, and the mark of a missing ring.","Desmond goes back to the trailer park alone. He sees the ring under a trailer, reaches for it, and is never seen again."],
 "Philadelphia":["Phillip Jeffries, missing for almost two years, walks out of a lift at FBI headquarters. He won't talk about Judy. He points at Cooper and asks who they think that is.","He describes a meeting above a convenience store: BOB, the small man, an old woman and her grandson. Then his chair is empty.","Cooper is sent to look for Desmond. He finds the car, with LET'S ROCK written on the windscreen, and a bare patch of ground where a trailer stood."],
 "Laura's last week":["Someone has torn pages from Laura's secret diary. She leaves it with Harold Smith.","An old woman gives her a picture of an open door. Her grandson says the man behind the mask is in her room. She goes home and finds BOB there, then watches her father walk out of the house.","In a dream the small man holds out Teresa's ring, and Cooper tells her not to take it. Then Annie is in her bed, with a message for the diary.","Mike pulls up beside Leland's car, waves the ring and shouts that it's her father.","BOB comes through her window. This time she sees his face change."],
 "The last night":["Laura says goodbye to Bobby and to James, and goes to the cabin with Ronette, Jacques and Leo.","Leland waits outside. He knocks Jacques down, Leo runs, and he walks both girls to the train car.","Ronette sees an angel, and her hands are free. Mike gets the door open for a moment. Ronette falls out, and the ring rolls in.","Laura puts it on. BOB can't have her now, so he kills her."],
 "The red room":["BOB and Leland stand in front of Mike and the small man, who want what they're owed. The subtitles call it pain and sorrow. It looks like creamed corn.","Laura sits in the red room with Cooper's hand on her shoulder. An angel appears. She cries, and then she laughs."]},
watch:["Deer Meadow as a negative of Twin Peaks: bad coffee, a cruel sheriff, a waitress nobody misses.","The ceiling fan at the top of the Palmers' stairs. When it's on, he's coming.","Blue light and electricity whenever something from the other place is near.","Donna is played by Moira Kelly here, not Lara Flynn Boyle."],
diane:"Diane, I never met her. I described her to Albert once, a week too early, and he told me I'd just described half the high school girls in America. I would like it noted that I was right, and that it did her no good at all."});

/* title, text, where it belongs */
const MISSING=[
["Desmond and the sheriff","Sheriff Cable shows off by bending a steel bar, then fights Desmond for Teresa's body. Desmond wins, and bends one too.","Deer Meadow"],
["The clock","Cooper stands in his office doorway talking to Diane, who we neither see nor hear. She has changed one thing in the room. It's the clock.","Philadelphia"],
["Stanley's flat","Cooper visits Sam Stanley, who asks about the blue rose. Cooper doesn't answer.","Philadelphia"],
["Buenos Aires","Before he appears in Philadelphia, Jeffries checks in to a hotel in Argentina and is handed a letter. Afterwards he is back there on the stairs, screaming, beside a scorched wall.","Philadelphia"],
["Supper in Norwegian","Leland stamps in like a giant and teaches his wife and daughter to introduce themselves in Norwegian. They all end up laughing. It is the only happy hour the Palmers get.","Thursday 16 February"],
["Two by fours","The old bank manager, Dell Mibbler, complains to Josie and Pete that his two-by-fours don't measure two by four.","Last week"],
["Kind of quiet","Nadine sees Norma at the counter and drags Ed out. Norma cries in a booth, and he comes back.","Friday 17 February"],
["The muffin","Laura cries at the Haywards' house. Doc Hayward reads her a message from an empty prescription: the angels will return.","Friday 17 February"],
["Is it future, or is it past?","More of the dream. The small man shows Cooper the ring and asks him this.","Friday 17 February"],
["Ed's truck","Ed and Norma sit in the dark with the radio on.","Last week"],
["Teresa's phone calls","Teresa rings Jacques to ask what the girls' fathers look like. Then she rings Leland.","1988"],
["Bernie on foot","Truman, Hawk and Andy plan to catch Bernard Renault crossing the border. Andy worries about all the walking.","Last week"],
["Baby laxative","Bobby opens the bag he killed a man for. It isn't cocaine.","After the shooting"],
["Jacoby rings","He wants to know why she missed their appointment. She promises him a tape.","After the shooting"],
["Asparagus","Laura won't eat it. Sarah says Leland is working late with Ben, and to be home by nine.","Thursday 23 February"],
["Major Briggs reads","The Major reads aloud from the Book of Revelation while Laura is downstairs with Bobby.","Thursday 23 February"],
["A prowler","Josie reports someone outside. Lucy and Andy frighten each other in a corridor.","Thursday 23 February"],
["Waiting for James","Laura hides in the bushes. Leland comes home, stops, and looks straight towards her.","Thursday 23 February"],
["The Log Lady listens","She sits in her cabin and hears the screams.","Thursday 23 February"],
["Some months later","Annie lies in hospital and says her message aloud. A nurse steals the ring from her finger.","After episode 29"],
["But I haven't brushed my teeth yet","Truman and Doc Hayward get into the bathroom. The thing that looks like Cooper says he hit his head, and that it struck him as funny.","After episode 29"]
];

/* the last week, day by day: heading, note, [title, text, deleted scene?], [kind, what the series says] */
const WEEK=[
["Thursday 16 February","A week to go.",[
 ["School with Donna","They walk in together, past Bobby and Mike. Laura sees James in secret between lessons."],
 ["Falling in space","Donna asks whether you'd slow down or go faster. Laura says faster and faster, then you'd burst into fire, and the angels wouldn't help you, because they've all gone away."],
 ["The torn pages","Pages are missing from her secret diary. She is sure BOB took them."],
 ["Harold keeps the diary","She drives to Harold Smith's, tells him BOB is real, and leaves the book with him."],
 ["Supper in Norwegian","The family practises a greeting for Ben's investors, and laughs.",1]],
 [["New","The series never says how Harold came to have the diary, or that pages had gone before he tore it up himself."],["Matches","The Norwegians arrive a week later, and Audrey sends them home."]]],
["Friday 17 February","Leland comes home in the middle of the day, for an aspirin, he says.",[
 ["Cooper describes her","In Philadelphia, Cooper tells Albert the killer will strike again. He says she'll be blonde, at school, and crying out for help."],
 ["The picture of a door","Outside the diner an old woman gives Laura a framed picture. Her grandson says the man behind the mask is looking for the book with pages torn out."],
 ["BOB in her room","He is searching the hiding place. Laura runs, and from the bushes sees her father come out of the house."],
 ["The angels will return","Doc Hayward pretends to read it from a prescription.",1],
 ["Dirty hands","At dinner Leland inspects her fingernail and wants to know who gave her the half heart. Later he comes to her room in tears and says he loves her."],
 ["The ring, and Annie","She dreams of the door, the red room and the ring. Cooper says not to take it. Annie says the good Dale is in the Lodge and can't leave, and to write it in her diary."]],
 [["Matches","The old woman and the boy are the Tremonds from Donna's delivery round. The film's credits call her Mrs Chalfont."],["Puzzle","Cooper and Annie go into the Lodge in episode 29, more than a month after this dream."]]],
["Saturday 18 February","",[
 ["The Roadhouse","The Log Lady meets her at the door, touches her forehead, and warns her about a fire that is hard to put out. Inside, Laura cries at the song."],
 ["Over the border","Two men Jacques has sent take her to a bar in Canada, the Power and the Glory. Donna insists on coming, and somebody drugs her drink. Laura sees what is happening and takes her home."],
 ["Ronette and Teresa","Ronette says Teresa had been planning to blackmail someone before she died."]],
 [["Gap","In the series Donna never mentions that night. In the film she can hardly remember it."]]],
["Sunday 19 February","",[
 ["Don't be like me","Laura says it to Donna in the morning, and means it."],
 ["The man in the camper van","Mike chases Leland's car, shouts that he stole the corn, shows Laura the ring and tells her it's her father. Leland revs the engine to drown him out."],
 ["What Leland remembers","Parked at a garage, he remembers Teresa. He had been seeing her, went to meet her and two friends, and found that one of the friends was Laura. He left, and Teresa worked out who he was. So he killed her."],
 ["Three times she's seen that ring","On Mike, in her dream, and on Teresa."]],
 [["Matches","Leland says he killed Teresa in episode 16. The film shows why he did it."],["New","The series never mentions the ring."]]],
["Monday 20 to Wednesday 22 February","The film gives no dates here, so these are in order but not pinned to a day.",[
 ["Johnny Horne's birthday","Leland reminds everyone at breakfast."],
 ["The man in the woods","Bobby and Laura go to buy cocaine that Jacques has arranged. The seller is Cliff Howard, the deputy from Deer Meadow. He draws a gun, and Bobby shoots him."],
 ["Ten thousand dollars","Bobby gives her the money to hide in her bank box.",1],
 ["Baby laxative","The bag was a fake.",1],
 ["James at the door","He asks where she was. Leland is watching."],
 ["She sees his face","Leland gives Sarah a drugged glass of milk, and Sarah sees a pale horse. The fan turns. BOB comes through the window, and Laura sees that he is her father."]],
 [["Matches","James told Donna in the pilot that Laura said Bobby had killed a man."],["Matches","The $10,000 is in her bank box when Cooper opens it."],["Matches","Sarah sees the same horse the night Maddy dies."]]],
["Thursday 23 February","The last day.",[
 ["Stay away from me","She says it to Leland at breakfast."],
 ["Goodbye, Bobby","He understands that she mostly wanted the cocaine, and lets her go."],
 ["The angel disappears","She looks at the picture on her wall, and the angel fades out of it."],
 ["James","They ride into the woods. She tells him his Laura is gone. At the traffic lights she jumps off, says she loves him, and runs."],
 ["The cabin","Ronette, Jacques and Leo. Waldo is let out of his cage. Laura asks to be untied, and isn't."],
 ["Leland","He has been watching through the window. He hits Jacques with a bottle, and Leo drives away."],
 ["The train car","He shows her the diary pages and says he always thought she knew it was him. Ronette gets out. Laura puts on the ring."],
 ["The lake","He wraps her in plastic and lets her go. By morning she is on the shore, and the series begins."]],
 [["Differs","In episode 7 Jacques says it was Leo who hit him with the bottle. Here it's Leland. Jacques was very drunk."],["Differs","In episode 16 the last phone call came from Ben's office, and Leland made it. Here we see James ring. Both could have happened."],["Matches","The Log Lady's log heard four people pass, then one more man."],["Unseen","The series puts Laura at Josie's for an English lesson at five. The film leaves it out."]]]
];

/* where film and series pull apart: title, series, film */
const CLASH=[
["Who worked Teresa's case","Cooper talks about it as his own.","Desmond and Stanley do the work. Cooper only comes to look for Desmond."],
["Who hit Jacques","Leo, says Jacques.","Leland."],
["The last phone call","Leland, from Ben's office.","James, to arrange to meet."],
["What Donna knew","She is shocked by Laura's secrets.","She followed Laura over the border five nights before the murder."],
["When Jeffries came back","He isn't in the series.","The film shows it before the card that says a year has passed. In a deleted scene he reads February 1989 on a calendar."],
["Annie's clothes","She comes out of the Lodge in black.","In the deleted scenes she is wearing Caroline's dress."],
["The ring","Never mentioned.","At the centre of everything. Nobody in the series says that Laura was wearing one when she was found."]
];

GROUPS.deer="Deer Meadow";
const F=(x,s)=>[30,x,s];
PEOPLE.push(
["desmond",[[30,"Chester Desmond"]],"Chris Isaak","law","cuffs",30,"FBI special agent who worked Teresa's case",[F("Can read one of Cole's coded briefings at a glance."),F("Beats Sheriff Cable in a fight over the body.",2),F("Finds Teresa's ring under a trailer, and vanishes.")],[["cole",30,"his boss"],["stanley",30,"partner on the case"],["teresa",30,"investigated her death"]]],
["stanley",[[30,"Sam Stanley"]],"Kiefer Sutherland","law","tweezers",30,"FBI forensics man, fresh from cracking the Whiteman case",[F("Finds the letter T under Teresa's nail."),F("Can price a sheriff's station, furniture included."),F("Asks Cooper about the blue rose and gets no answer.",2)],[["cole",30,"his boss"]]],
["jeffries",[[30,"Phillip Jeffries"]],"David Bowie","law","lift",30,"FBI agent, missing for almost two years",[F("Walks out of a lift in Philadelphia, says he won't talk about Judy, and asks who Cooper really is."),F("Has seen a meeting above a convenience store."),F("Disappears from his chair."),F("Is back on a hotel staircase in Buenos Aires a moment later, in agony.",2)],[["cole",30,"old friend"],["cooper",30,"doesn't trust him"]]],
["lil",[[30,"Lil the dancer"]],"Kimberly Ann Cole","law","wig",30,"Gordon Cole's briefing, in person",[F("A sour face, a fist, a hand in a pocket, a walk on the spot. Every part of it means something."),F("Wears a blue rose, which Desmond says he can't talk about.")],[["cole",30,"dances his messages"]]],
["carl",[[30,"Carl Rodd"]],"Harry Dean Stanton","deer","trailer",30,"Runs the Fat Trout Trailer Park",[F("Doesn't like being woken before nine."),F("Makes a cup of coffee strong enough to wake two FBI agents."),F("Says quietly that he's already gone places, and just wants to stay where he is.")],[["teresa",30,"his tenant"],["desmond",30,"showed him round"]]],
["cable",[[30,"Sheriff Cable"]],"Gary Bullock","deer","rebar",30,"Sheriff of Deer Meadow, and everything Truman isn't",[F("Keeps the FBI waiting, and offers them nothing."),F("Bends steel bars for show. Loses to Desmond.",2)],[["desmond",30,"no help to him"]]],
["cliff",[[30,"Cliff Howard"]],"Rick Aiello","deer","nightstick",30,"Cable's deputy",[F("Lives at the same trailer park as Teresa."),F("A year later he brings drugs to the woods outside Twin Peaks, draws a gun, and is shot by Bobby."),F("The drugs were baby laxative.",2)],[["cable",30,"his boss"],["bobby",30,"killed by him"],["jacques",30,"sent by him"]]],
["irene",[[30,"Irene"]],"Sandra Kinder","deer","pot",30,"Night waitress at Hap's Diner",[F("Worked with Teresa for a month. She was never on time."),F("Remembers that Teresa's left arm went dead for three days."),F("Calls the murder a freak accident.")],[["teresa",30,"worked with her"]]],
["buck",[[30,"Buck"]],"Victor Rivers","border","beermug",30,"One of two men Jacques sends to the Roadhouse",[F("Takes Laura and Donna over the border, and puts something in Donna's drink.")],[["jacques",30,"sent by him"],["donna",30,"drugged her"]]],
["jumping",[[30,"The Jumping Man"]],"Carlton Lee Russell","other","beak",30,"A figure in red with a long white nose",[F("Leaps on and off a crate at the meeting above the store."),F("Mrs Tremond's grandson wears a mask like his face.")],[]],
["woodsmen",[[30,"The woodsmen and the Electrician"]],"Jürgen Prochnow, David Brisbin and Calvin Lockhart","other","woodsman",30,"Others at the meeting above the store",[F("Two bearded men sit by the wall and say nothing."),F("The Electrician says one word: electricity.")],[]],
["angel",[[30,"The angels"]],"Karin Robison and Lorna MacMillan","other","angel",30,"One in a picture, one in a train car, one in the red room",[F("Laura thinks they have all gone away."),F("One leaves the picture on her wall."),F("One appears to Ronette, and her hands are free."),F("One comes for Laura at the end.")],[["laura",30,"comes for her"],["ronette",30,"appeared to her"]]],
["nurse",[[30,"Annie's nurse"]],"Therese Xavier Tinling","town","nursecap",30,"Looks after Annie, up to a point",[F("Hears Annie's message and takes no notice. Steals the ring from her finger.",2)],[["annie",30,"stole from her"]]],
["dell",[[29,"Dell Mibbler"]],"Ed Wright","town","cash",29,"Very old manager of the Savings and Loan",[[29,"Fetches Audrey a glass of water, and shows Andrew and Pete to the vault. He is in the bank when it blows up."],F("Once complained that Pete's two-by-fours weren't two by four.",2)],[["pete",29,"at the vault with him"]]]
);
const FILM_FACTS={
laura:[F("Hides her secret diary with Harold when she finds pages missing."),F("Has known BOB since she was twelve. Works out in her last week that he is her father."),F("Gets Donna out of the bar in Canada, and tells her not to be like her."),F("Laughs through supper in Norwegian.",2),F("Puts on the ring, so BOB can't have her."),F("Sees her angel.")],
leland:[F("Was seeing Teresa Banks. Killed her when she found out who he was."),F("Took the pages from Laura's diary."),F("Weeps at Laura's bedside, an hour after frightening her at dinner."),F("Gives Sarah drugged milk."),F("Stands in the red room beside BOB, with blood on his shirt.")],
teresa:[F("Seventeen, and new in Deer Meadow. Waited tables at Hap's for a month."),F("Wore a green and gold ring, which wasn't on her body."),F("Her left arm went numb for three days before she died."),F("Rang Jacques to find out who Leland was, then tried to blackmail him.",2)],
sarah:[F("Drinks the milk Leland brings her, and sees a pale horse."),F("Forgets she is wearing the blue sweater she's looking for, and fears she's having another breakdown. It was on Laura.",2)],
donna:[F("Follows Laura to a bar in Canada and is drugged. Remembers almost nothing."),F("Played in the film by Moira Kelly.")],
james:[F("Asks Laura to let him help. She tells him his Laura is gone."),F("Lets her go at the traffic lights, because she runs.")],
bobby:[F("Shoots a man in the woods over a bag of drugs."),F("Finds out it was baby laxative.",2),F("Realises why Laura was with him, and kisses her goodbye.")],
mike:[F("Is, according to Bobby, the man.")],
ronette:[F("Knew Teresa Banks, through Laura."),F("Sees an angel in the train car. Falls out of the door as Mike opens it.")],
jacques:[F("Sends Laura two strangers, and Bobby a crooked deputy."),F("Is knocked out by Leland, not Leo.")],
leo:[F("Shows Shelly how to scrub a floor. He should try it."),F("Drives off and leaves both girls behind.")],
shelly:[F("Does Laura's delivery round on the Friday.")],
cooper:[F("Told Cole he was worried about 16 February, because of a dream."),F("Goes to Deer Meadow for Desmond, and finds his car."),F("Describes Laura to Albert a week before she dies."),F("Appears in her dream and tells her not to take the ring."),F("Is told by the small man that someone else has the ring now, and that there is nowhere to go but home.",2),F("Is with her in the red room at the end.")],
cole:[F("Sends briefings by dance. Calls some cases blue rose."),F("Is the only one who seems glad to see Jeffries.")],
albert:[F("Tells Cooper he has just described half the high school girls in America.")],
onearm:[F("Chases Leland's car and tells Laura it's her father."),F("Reaches the train car too late, and leaves the ring behind.")],
bob:[F("Sits at the table above the store with the small man."),F("Wanted Laura. The ring stopped him."),F("Has to hand over his pain and sorrow in the red room.")],
little:[F("Says he is the arm. Mike cut his off, and this seems to be what became of it."),F("Offers Laura the ring."),F("Eats the corn.")],
tremond:[F("Rented a trailer in Deer Meadow under the name of Chalfont. The ring was beneath it."),F("Sat in the room above the store."),F("Gave Laura a picture of a door.")],
harold:[F("Is given the diary on 16 February. Tells her BOB isn't real.")],
log:[F("Stops Laura outside the Roadhouse and puts a hand to her forehead."),F("Hears the screams from her cabin.",2)],
annie:[F("Turns up in Laura's dream, weeks before Cooper meets her, with a message about him."),F("Repeats it in hospital, with the ring on her finger, until a nurse steals it.",2)],
hayward:[F("Tells Laura the angels will come back.",2)],jacoby:[F("Rings to ask for a tape, and a kiss.",2)],major:[F("Reads Revelation to his wife on the night Laura dies.",2)],
norma:[F("Meets Ed in his truck, at night, and wishes it were simpler.",2)],ed:[F("Comes back to the diner to say sorry.",2)],nadine:[F("Walks out of the Double R at the sight of Norma.",2)],
pete:[F("Beats Dell Mibbler in an argument about the size of a plank.",2)],josie:[F("Reports a prowler on the night Laura dies.",2)],truman:[F("Is setting a trap for Bernard Renault that week.",2)],lucy:[F("Meets Andy at speed in a corridor.",2)],bernard:[F("Is known to be coming over the border on foot.",2)]
};
Object.entries(FILM_FACTS).forEach(([id,f])=>PEOPLE.find(p=>p[0]===id)[7].push(...f));
const FILM_LINKS={teresa:[["leland",30,"killed by him"],["ronette",30,"friend"],["laura",30,"knew her"]],annie:[["laura",30,"came to her in a dream"]],laura:[["tremond",30,"gave her a picture"]]};
Object.entries(FILM_LINKS).forEach(([id,l])=>PEOPLE.find(p=>p[0]===id)[8].push(...l));
ACTORS.teresa=[[30,"Pamela Gidley"]];ACTORS.donna=[[0,"Lara Flynn Boyle"],[30,"Lara Flynn Boyle, and Moira Kelly in the film"]];
(ROLES.laura??=[]).push([30,"Homecoming queen, 17, who worked out who he was"]);(ROLES.teresa??=[]).push([30,"Leland's first victim, killed in Deer Meadow in 1988"]);
Object.assign(REV2,{"his boss":"works for him","partner on the case":"partner on the case","investigated her death":"case investigated by","old friend":"old friend","doesn't trust him":"distrusted by","dances his messages":"briefs by dance through her","his tenant":"landlord","showed him round":"was shown round by","no help to him":"got no help from","sent by him":"sent him","worked with her":"worked with","drugged her":"drugged by","comes for her":"her angel","appeared to her":"saw one","stole from her":"robbed by","at the vault with him":"at the vault with him","friend":"friend","knew her":"knew her","came to her in a dream":"seen in a dream","gave her a picture":"was given a picture"});

CLUES.push(
["owlring","The green ring","owlring",30,"On Teresa's hand, then under a trailer",[F("Gold, with a green stone and the Owl Cave symbol. Teresa wore it in a photograph, and it wasn't on her body."),F("Desmond reaches for it and vanishes. The small man offers it to Laura. Mike wears it, and drops it at the train car."),F("Laura puts it on, and BOB can't have her."),F("Annie has it after the Lodge. A nurse steals it.",2)],null,[["teresa",30,"wore it"],["desmond",30,"found it"],["laura",30,"put it on"],["onearm",30,"dropped it"],["annie",30,"had it last"]],[3,1],3],
["bluerose","The blue rose","bluerose",30,"Pinned to Lil's dress",[F("Desmond can explain everything else about the dance. This he can't talk about."),F("Stanley asks Cooper, and Cooper changes the subject.",2)],null,[["lil",30,"wore it"],["desmond",30,"knows, and won't say"]],[0,0],3],
["lettert","The letter T","letter",30,"Under Teresa's fingernail",[F("Stanley finds it with tweezers and a very bright light."),F("It is the first letter of BOB's note to nobody. Laura's R comes a year later.")],30,[["teresa",30,"the first"],["stanley",30,"found it"]],[1,0],3],
["letsrock","LET'S ROCK","windscreen",30,"Desmond's car, in Deer Meadow",[F("Written on the windscreen in red. The car is there, and Desmond isn't."),F("They are the first words the small man says to Cooper in his dream a year later.")],null,[["desmond",30,"his car"],["cooper",30,"found it"],["little",30,"his words"]],[1,2],3],
["store","Above the convenience store","stairs",30,"What Jeffries saw",[F("A dirty room, a green table, bowls of corn. BOB, the small man and others are there."),F("Mike said in Cooper's dream that he and BOB lived in a place like it.")],null,[["jeffries",30,"saw it"],["bob",30,"was there"],["tremond",30,"was there"]],[4,0],3],
["judy","Judy","monkey",30,"Said by Jeffries",[F("He says he isn't going to talk about her, and that they'll leave her out of it."),F("In Buenos Aires he asks for a Miss Judy, and is given a letter from a young lady.",2)],null,[["jeffries",30,"won't talk about her"]],[2,0],3],
["corn","Pain and sorrow","corn",30,"The red room",[F("Its name is garmonbozia, and it looks like creamed corn. The spirits live on it."),F("Mike says BOB stole his."),F("It explains why Mrs Tremond didn't want creamed corn on her plate, or why somebody had to take it away.")],30,[["bob",30,"owes it"],["onearm",30,"wants it back"],["little",30,"eats it"]],[5,1],3],
["pole","The telegraph pole","pole",30,"Fat Trout Trailer Park",[F("Number 6. It hums, and Desmond stops to look at it on his way to the ring."),F("The small man makes the same sound with his mouth.")],null,[["desmond",30,"stopped by it"],["carl",30,"on his land"]],[0,3],3],
["pages","The torn diary pages","diary",30,"Laura's secret diary",[F("Missing on 16 February. Laura blames BOB, and is right in a way."),F("Leland has them in the train car.")],30,[["leland",30,"took them"],["laura",30,"wrote them"],["harold",30,"kept the rest"]],[5,4],3],
["picture","The picture of a door","door",30,"Given to Laura outside the diner",[F("An empty room and a door standing open. She hangs it up, and that night she walks through it."),F("She takes it down in the morning.")],null,[["tremond",30,"gave it"],["laura",30,"walked into it"]],[4,4],3],
["message","The good Dale","note",30,"Written in Laura's diary",[F("Annie says he is in the Lodge and can't leave. Laura writes it down, days before she dies."),F("Annie says it again in hospital, and nobody writes it down.",2)],null,[["annie",30,"said it"],["laura",30,"wrote it"],["cooper",30,"is about him"]],[2,4],3],
["laxative","The man in the woods","bag",30,"A drug deal at night",[F("A crooked deputy, a drawn gun, and Bobby shooting first."),F("Laura tells James that Bobby killed someone. He passes it on to Donna in the pilot, and nothing comes of it."),F("The drugs were baby laxative.",2)],30,[["bobby",30,"shot him"],["cliff",30,"the dead man"]],[6,3],3],
["fan","The ceiling fan","fan",30,"The top of the Palmers' stairs",[F("Leland turns it on before he comes to her room. It covers the noise."),F("BOB's voice speaks through it.",2)],30,[["leland",30,"turned it on"],["bob",30,"speaks through it"]],[6,1],3]
);
const PINNED3=[["teresa",[1,1]],["desmond",[0,1]],["lil",[0,2]],["jeffries",[3,0]],["laura",[4,2]],["leland",[6,2]],["bob",[5,0]],["onearm",[3,2]],["annie",[2,3]],["cooper",[2,2]],["tremond",[4,3]],["little",[5,2]],["bobby",[6,4]],["harold",[5,3]]];
const FILM_CLUES={secret:[F("Laura left it with Harold on 16 February because pages were already missing.")],box:[F("The money came from the drug deal in the woods. Bobby asked her to hide it.",2)],necklace:[F("Leland noticed it at dinner on the 17th, and demanded to know who gave it to her.")],logtale:[F("We see all five: Leo and Jacques, Laura and Ronette, then Leland.")],traincar:[F("Mike got the door open. Ronette fell out, and Laura didn't.")],tapes:[F("Jacoby rang and asked her to make him one the day before she died.",2)],cave:[F("The same symbol is on Teresa's ring.")],firenote:[F("Laura says the words to Harold, a week before.")],vision:[F("Laura has been seeing him in the same room since she was twelve.")]};
Object.entries(FILM_CLUES).forEach(([id,f])=>CLUES.find(c=>c[0]===id)[5].push(...f));

STATE.push("We know how it began. Leland, with BOB in him, killed Teresa Banks in Deer Meadow a year earlier because she had worked out who he was. Laura worked it out too, and wouldn't let BOB in. A green ring runs through all of it, and nobody in the series ever mentions it.");
COOPER[30]="Still in the Black Lodge. Laura wrote it in her diary, on the word of someone she had never met. As far as we know, nobody has read that page.";
const BESIDE=[
["leland",[[30,"Her father","He asked about the necklace, and he had the pages."]]],
["donna",[[30,"Best friend","Followed her over the border, and forgot."]]],
["james",[[30,"In love","The last to try to stop her."]]],
["bobby",[[30,"Boyfriend","Killed a man in front of her."]]],
["harold",[[30,"Trusted","Kept the diary, and didn't believe her."]]],
["onearm",[[30,"Tried to warn her","Too loudly, and from a moving van."]]],
["ronette",[[30,"With her at the end","And got out."]]],
["cooper",[[30,"In her dreams","They never met alive."]]]];
LODGE.push(
[30,"The meeting above the store","Jeffries saw BOB, the small man and the others together in one room. They clap, and they are behind the red curtains."],
[30,"What they live on","Pain and sorrow. In the red room BOB has to pay the small man and Mike what he stole."],
[30,"The ring","The small man offers it, and Cooper warns against it. Laura takes it anyway, and it saves her from BOB, though not from dying."],
[30,"Is it future, or is it past?","A deleted scene. The small man asks it, and Cooper can't answer. Annie's message reached Laura before Annie had met him."],
[30,"Nowhere to go but home","A deleted scene, set after episode 29. The ring has gone from its table. Cooper asks how he can leave, and he can't."],
[30,"The angel","Cooper is standing by Laura's chair when it comes for her."]);
DREAM[0][2].push(F("Jeffries saw the room above the store."));DREAM[2][2].push(F("Laura already knew the words. She says them to Harold."));DREAM[8][2].push(F("In Laura's own dream, on 17 February, he is already there."));DREAM[3][2].push(F("Laura wears black in the red room, after her death."));
QUESTIONS.push([30,"Where is Agent Desmond?"],[30,"Who is Judy?"],[30,"Where was Jeffries for two years?"],[30,"What does the blue rose mean?"],[30,"Who has the ring now?"],[30,"Will anyone find the page about the good Dale?"]);
const FILM_PLACES={palmer:[F("The fan at the top of the stairs, and the bushes Laura hides in.")],rr:[F("The old woman and the boy stand across the car park with a picture.")],roadhouse:[F("The Log Lady stops Laura at the door.")],school:[F("Laura walks in with Donna a week before the end.")],haroldhouse:[F("Laura brings him the diary.")],cabinp:[F("Leland watches from outside.")],traincarp:[F("Mike reaches it, and can't get in.")],sparkwood:[F("James stops for the light, and she runs.")],hospital:[F("Annie gives her message to a nurse.",2)],motel:[F("Mike sits in a ring of candles.",2)]};
Object.entries(FILM_PLACES).forEach(([id,f])=>PLACES.find(p=>p[0]===id)[6].push(...f));
PLACES.push(
["powerglory","The Power and the Glory",30,2110,182,"neonbar",[F("A bar just over the border, so loud that everyone shouts. Laura brings Donna home from here.")]],
["deermeadow","The road to Deer Meadow",30,1890,1660,"trailer",[F("Off the map, in the same corner of the state. Teresa's trailer, Hap's Diner and a sheriff who won't help.")]]);
const FILM_SETUPS={0:"James's story about Bobby killing a man.",1:"What the $10,000 was for.",2:"Why the small man says let's rock.",7:"Who really knocked out Jacques.",9:"What the creamed corn is.",10:"How Harold came to have the diary.",14:"The white horse.",25:"Where else the Owl Cave symbol turns up.",29:"Whether anyone was told about Cooper."};
Object.entries(FILM_SETUPS).forEach(([n,t])=>EPS[n].later.push([30,t]));

/* what the film adds to earlier episodes */
const AFTER={
ep:{0:["Laura has been dead for hours when Pete finds her, and we now know every one of them.","James says Laura told him Bobby had killed a man. He had, two or three nights before.","Leland is selling to the Norwegians. A week ago he was teaching his family to greet them."],
1:["Sarah's blue sweater, the milk and the horse: she has been drugged and doubted for years."],
2:["The small man's first words are the ones painted on Desmond's windscreen.","The dream isn't only Cooper's. Laura was in it first, with him."],
3:["Donna and Bobby both stand at the grave knowing more than they say."],
4:["Gerard says he has no idea who BOB is. The week before, he chased Leland's car, shouting."],
5:["The log's story is right in every detail."],
6:["Waldo really was let out of the cage, and Leo really did tell her to bite the bullet."],
7:["Jacques blames Leo for the bottle. It was Leland, who then smothered him before he could think it over."]},
who:{laura:"She got Donna out, sent James away, and wouldn't give BOB what he wanted. The series treats her as a mystery. The film shows how brave she was.",leland:"He took the pages himself. At the end he says he always thought she knew it was him.",tremond:"The old woman with the creamed corn was at the meeting above the store.",annie:"She had already tried to save Cooper, a month before she met him.",harold:"He told Laura that BOB wasn't real. That may be why he kept the diary so carefully afterwards.",jacques:"He never knew who hit him.",sarah:"She was drugged on the nights that mattered.",cooper:"He saw it coming, down to the colour of her hair, and couldn't say where."},
clue:{twine:"The second tying was Leland, on the way to the train car.",cave:"It is the same mark as on the ring.",diary:"The last entry she let anyone find. The real one was already at Harold's.",letterr:"The second letter he left. The first was Teresa's T."}};
