/* ============================================================
   Political Academy — dispatches
   ------------------------------------------------------------
   Politics keeps moving after a unit ships. A dispatch is a short,
   dated update added here between full rewrites: it shows under
   "What's new" on Today and at the top of its country's page, and
   finished briefings are never rewritten just to add it.

   Add one per event, newest anywhere (the app sorts by date):

   window.POLITICS.addUpdate({
     id: "us-2026-11-04-midterms",         // unique, never reused
     unit: "us",                           // country id
     date: "2026-11-04",
     title: "Midterm results",
     md: "Two or three short paragraphs, same markup as briefings.",
     sources: [{ title: "…", publisher: "…", url: "https://…", date: "2026-11-04" }]
   });

   When the unit's "Where things stand" briefing is next rewritten,
   fold the dispatch into it and delete it from here.
   ============================================================ */

window.POLITICS.addUpdate({
  id: "br-2026-10-05-first-round",
  unit: "br",
  date: "2026-10-05",
  title: "First round: Flávio Bolsonaro ahead, runoff with Lula on 25 October",
  md:
    "Senator Flávio Bolsonaro finished first in the first round of Brazil's presidential election on 4 October, ahead of President Luiz Inácio Lula da Silva. With 99.96% of polling stations counted, Flávio had 47.04% of valid votes and Lula 45.15%, The Rio Times reported from the electoral court's count. Neither reached the 50% of valid votes needed to win outright, so the two meet in a runoff on 25 October.\n\n" +
    "The result surprised many: final polls had put Lula about 3 points ahead, according to CNBC. Flávio called his first-place finish \"the end of the PT era\"; Lula told supporters he had been \"convinced I would win the election in the first round\". The Washington Post noted that Flávio also won Minas Gerais, a state that has voted for the winner of every presidential election since 1989.\n\n" +
    "In the governors' races, São Paulo re-elected Tarcísio de Freitas in the first round with about 62.7% against 36.4% for Fernando Haddad of Lula's Workers' Party, The Rio Times reported. The runoff is expected to turn on voters who backed eliminated candidates and on turnout among those who stayed home.",
  sources: [
    { title: "Bolsonaro and Lula head to runoff: 5 takeaways from Brazil's election", publisher: "The Washington Post", url: "https://www.washingtonpost.com/world/2026/10/04/bolsonaro-lula-head-runoff-5-takeaways-brazils-election/", date: "2026-10-04" },
    { title: "Brazil election headed to runoff, projection shows, as Bolsonaro lead narrows", publisher: "CNBC", url: "https://www.cnbc.com/2026/10/04/brazil-presidential-election-lula-bolsonaro.html", date: "2026-10-04" },
    { title: "Flávio and Lula head to Brazil runoff, 99.9% counted", publisher: "The Rio Times", url: "https://www.riotimesonline.com/brazil-election-first-round-results-lula-flavio-2026/", date: "2026-10-05" },
    { title: "Tarcísio 62.7% in São Paulo, Rio likely runoff", publisher: "The Rio Times", url: "https://www.riotimesonline.com/brazil-governor-results-sao-paulo-rio-minas-2026/", date: "2026-10-05" },
    { title: "Brazil election runoff takeaways", publisher: "CNN", url: "https://www.cnn.com/2026/10/05/americas/brazil-election-runoff-takeaways-intl-hnk", date: "2026-10-05" }
  ]
});

window.POLITICS.addUpdate({
  id: "ca-2026-10-06-quebec",
  unit: "ca",
  date: "2026-10-06",
  title: "Quebec: Parti Québécois wins a minority, referendum promise intact",
  md:
    "The sovereigntist Parti Québécois (PQ) won Quebec's provincial election on 5 October and will form a minority government under Paul St-Pierre Plamondon. CBC News projected 59 seats for the PQ, five short of a majority in the 127-seat National Assembly, up from 3 in 2022. The Liberals of Charles Milliard become the official opposition with about 40 seats; the Conservatives of Éric Duhaime won about 19 and Québec solidaire about 9, CBC reported. The Coalition Avenir Québec, in power since 2018, was wiped out: it won no seats and its leader, Premier Christine Fréchette, lost her own. CNN noted the PQ won with less than 30% of the popular vote.\n\n" +
    "St-Pierre Plamondon campaigned on holding a third referendum on independence, after those of 1980 and 1995; U.S. News & World Report (Reuters) reported he has promised to hold it once Donald Trump leaves office. Without a majority, the Globe and Mail reported, the PQ would need support from other parties or individual members both to call a referendum and to stay in power.\n\n" +
    "Prime Minister Mark Carney congratulated St-Pierre Plamondon and said Ottawa would work with the new government: \"Building a stronger Québec is core to our mission of building a stronger Canada,\" he said, according to CNN, naming support for workers hit by U.S. tariffs, jobs and housing. In his victory speech, St-Pierre Plamondon said he would be \"direct\" and \"transparent\" with Ottawa, CBC reported.",
  sources: [
    { title: "Quebec election: Parti Québécois will form minority government, CBC News projects", publisher: "CBC News", url: "https://www.cbc.ca/news/canada/montreal/livestory/quebec-election-2026-results-9.7369473", date: "2026-10-05" },
    { title: "PQ in power, CAQ wiped off the map: Key takeaways from Quebec's election", publisher: "CBC News", url: "https://www.cbc.ca/news/canada/montreal/parti-quebecois-victory-quebec-election-2026-9.7370571", date: "2026-10-06" },
    { title: "Parti Québécois to form minority government in Quebec, setting up referendum fight", publisher: "The Globe and Mail", url: "https://www.theglobeandmail.com/canada/article-provincial-quebec-election-winner-parti-quebecois/", date: "2026-10-06" },
    { title: "Quebec separatists vowing independence vote win provincial election but fall short of majority", publisher: "CNN", url: "https://www.cnn.com/2026/10/06/americas/quebec-separatist-party-elections-result-win-intl-hnk", date: "2026-10-06" },
    { title: "Quebec election win for separatists could crimp Carney's response to Trump", publisher: "U.S. News & World Report (Reuters)", url: "https://www.usnews.com/news/world/articles/2026-10-05/quebec-heads-to-the-polls-with-focus-more-on-trump-than-independence", date: "2026-10-05" }
  ]
});

window.POLITICS.addUpdate({
  id: "ca-2026-10-20-alberta",
  unit: "ca",
  date: "2026-10-20",
  title: "Alberta votes to stay in Canada",
  md:
    "Albertans voted by about three to one on 19 October to remain in Canada rather than start the legal process towards a binding referendum on leaving. CBC News projected the result on election night. With more than 1.5 million votes counted, about 76% backed remaining and close to 24% backed beginning a process towards separation, according to unofficial Elections Alberta results reported by NBC News. The vote was non-binding. Elections Alberta had about 3.1 million eligible electors on its list and had predicted turnout of around 85%; the final turnout had not been published when this was written.\n\n" +
    "Nine other questions on immigration and the Constitution were still being counted on 20 October. In CBC's early-morning tally, eight of the nine had majority \"yes\" votes: the immigration questions were at roughly 57–58% yes and a proof-of-citizenship question at about 63%. The constitutional questions were closer, at about 51–53%, and the question on opting out of federal programmes was tight. CBC described these figures as unconfirmed.\n\n" +
    "Premier Danielle Smith, who campaigned for the remain side while urging a yes on the other questions as leverage in talks with Ottawa, welcomed the result; news reports on 20 October quoted her as saying \"Albertans have voted for a stronger Alberta in a united Canada\". Before the vote she had promised not to hold another independence referendum if the remain side won, CTV News reported. Prime Minister Mark Carney said in a statement that \"Albertans made a clear choice\" and \"chose unity\", the Globe and Mail and GB News reported. Keith Wilson, a leader of the separatist campaign, was quoted saying the numbers could still \"fluctuate\" before final results.",
  sources: [
    { title: "Alberta votes to stay in Canada, CBC News projects. Results on other 9 questions still being tallied", publisher: "CBC News", url: "https://www.cbc.ca/news/canada/edmonton/livestory/alberta-referendum-results-live-updates-separatism-october-19-2026-9.7387777", date: "2026-10-20" },
    { title: "Alberta rejects move toward independence from Canada in a victory for Carney", publisher: "NBC News", url: "https://www.nbcnews.com/world/north-america/alberta-voters-reject-move-independence-canada-cbc-projects-rcna604527", date: "2026-10-20" },
    { title: "Alberta referendum results: Majority vote to reject question on separation, Carney says they 'chose unity'", publisher: "The Globe and Mail", url: "https://www.theglobeandmail.com/canada/article-alberta-referendum-vote-2026-live-updates/", date: "2026-10-20" },
    { title: "PM Carney hails early results showing Alberta voting to stay in Canada", publisher: "UPI", url: "https://www.upi.com/Top_News/World-News/2026/10/20/canada-Alberta-referendum/3911792477909/", date: "2026-10-20" },
    { title: "Alberta independence referendum: Carney declares Albertans have made 'clear choice'", publisher: "GB News", url: "https://www.gbnews.com/news/world/alberta-independence-referendum-canadian-prime-minister-mark-carney-declares-clear-choice", date: "2026-10-20" },
    { title: "'Yes I do': Alberta Premier Smith promises not to hold later separation referendum if remain side wins October vote", publisher: "CTV News", url: "https://www.ctvnews.ca/politics/article/yes-i-do-alberta-premier-smith-promises-not-to-hold-later-separation-referendum-if-remain-side-wins-october-vote/", date: "2026" }
  ]
});

window.POLITICS.addUpdate({
  id: "br-2026-10-26-runoff",
  unit: "br",
  date: "2026-10-26",
  title: "Lula wins a fourth term; Flávio Bolsonaro rejects the result",
  md:
    "President Luiz Inácio Lula da Silva won Brazil's presidential runoff on 25 October, overturning his first-round defeat to Senator Flávio Bolsonaro. The Superior Electoral Court's count gave Lula 51.79% of valid votes to Flávio's 48.21%, a margin of about 4.4 million votes, The Rio Times reported; CNBC and NPR reported the same result. Turnout was about 80.8%, up from the first round. The final polls had put Flávio narrowly ahead, CNBC noted. Lula, who will be 81 when his new term begins on 5 January 2027, becomes the first Brazilian elected president four times.\n\n" +
    "Flávio Bolsonaro did not concede. He told reporters he would not accept the result and would seek to have it annulled, CNN and France 24 reported. The Associated Press, via PBS, reported that a Supreme Court justice's last-minute decision to extend voting by two hours could become the basis for legal action.\n\n" +
    "The result ends Flávio's promise to pardon his father, former president Jair Bolsonaro, who is serving a 27-year sentence for plotting a coup after the 2022 election, France 24 (AFP) reported before the vote. An amnesty passed by Congress remains the other route his allies have discussed. For relations with Washington, AP said Lula's win preserves a major counterweight to President Donald Trump in Latin America, with disputes over trade likely to continue. Trump praised Flávio after the first round without formally endorsing him, Newsweek reported, and US tariffs of 50% imposed in 2025, partly over Jair Bolsonaro's prosecution, were unpopular in Brazil.",
  sources: [
    { title: "Brazil runoff turnout 80.8%, Lula ahead by 4.4 million", publisher: "The Rio Times", url: "https://www.riotimesonline.com/brazil-runoff-turnout-margin-2026/", date: "2026-10-26" },
    { title: "Brazil's Lula wins historic presidential election; Bolsonaro reportedly refuses to concede", publisher: "CNBC", url: "https://www.cnbc.com/2026/10/26/brazil-lula-win-presidential-election-runoff-vote.html", date: "2026-10-26" },
    { title: "In stunning victory, Brazil's Lula wins fourth presidential term", publisher: "NPR", url: "https://www.npr.org/2026/10/25/nx-s1-6016299/brazil-lula-bolsonaro-election", date: "2026-10-25" },
    { title: "Brazil's Lula completes stunning turnaround to secure election victory, as Trump ally Bolsonaro rejects result", publisher: "CNN", url: "https://www.cnn.com/2026/10/25/americas/brazil-election-lula-bolsonaro-intl-latam", date: "2026-10-25" },
    { title: "Lula beats Bolsonaro in Brazil runoff, securing fourth presidential term", publisher: "PBS NewsHour (AP)", url: "https://www.pbs.org/newshour/world/brazil-votes-in-a-tense-lula-vs-bolsonaro-runoff-with-u-s-influence-over-latin-america-at-stake", date: "2026-10-25" },
    { title: "Brazil election offers Jair Bolsonaro a shot at revenge", publisher: "France 24 (AFP)", url: "https://www.france24.com/en/live-news/20261009-brazil-election-offers-jair-bolsonaro-a-shot-at-revenge", date: "2026-10-09" },
    { title: "Donald Trump's 'Donroe Doctrine' faces setback as Lula wins in Brazil", publisher: "Newsweek", url: "https://www.newsweek.com/brazil-election-trump-ally-bolsonaro-vs-lula-final-polls-and-odds-12613505", date: "2026-10-26" }
  ]
});

window.POLITICS.addUpdate({
  id: "il-2026-10-28-election",
  unit: "il",
  date: "2026-10-29",
  title: "Israel votes: no bloc reaches 61",
  md:
    "Neither camp won a majority in Israel's Knesset election on 27 October. With about 90% of ballots counted, the Central Elections Committee's figures gave Benjamin Netanyahu's bloc (Likud, Shas, United Torah Judaism, Otzma Yehudit and Religious Zionism) 53 seats, eight short of the 61 needed, The Times of Israel and The Jerusalem Post reported. The bloc led by former army chief Gadi Eisenkot had 48, and Arab-led parties a record 19. Likud remained the largest party with 26 seats, ahead of Eisenkot's Yashar with 21; the Joint List and Naftali Bennett and Yair Lapid's joint list B'Yachad had 12 each. Double-envelope ballots, including soldiers', were still being counted, and official results are due on 4 November.\n\n" +
    "President Isaac Herzog will consult every party and then choose the member he thinks most likely to assemble a 61-seat majority, who need not lead the largest party; that person gets 28 days, which can be extended by 14. ABC News (Australia) reported that Herzog urged the parties to come \"with an open mind\". Netanyahu was expected to claim the mandate as head of the largest party, The Times of Israel reported, while Eisenkot could gather more recommendations if Arab parties back him.\n\n" +
    "For Netanyahu, the result means weeks of bargaining with no clear route to a majority, Axios reported, while he stays on as caretaker prime minister. Eisenkot has ruled out serving under him, including in a rotation, Israeli media reported, which makes a unity government between the two largest parties unlikely. A fresh election is possible if no one can form a government.",
  sources: [
    { title: "With 90% of votes counted, Netanyahu bloc has 53 seats, Eisenkot's 48; Arab parties surge to 19", publisher: "The Times of Israel", url: "https://www.timesofisrael.com/with-85-of-votes-counted-netanyahu-bloc-has-53-seats-eisenkots-48-arab-parties-surge-to-19/", date: "2026-10-28" },
    { title: "Israel election results: Benjamin Netanyahu bloc wins 53 seats, opposition holds 48", publisher: "The Jerusalem Post", url: "https://www.jpost.com/israel-election-2026/article-913122", date: "2026-10-28" },
    { title: "Israel election results: Netanyahu bloc at 53 seats, Eisenkot bloc at 48 as nearly all votes counted", publisher: "Ynet", url: "https://www.ynetnews.com/article/hjnatbkaml", date: "2026-10-28" },
    { title: "Israel's President Isaac Herzog urges 'open mind' as Netanyahu and opponents struggle for majority", publisher: "ABC News (Australia)", url: "https://www.abc.net.au/news/2026-10-29/herzog-netanyahu-israel-election/107321418", date: "2026-10-29" },
    { title: "Netanyahu expected to demand mandate to form government if Likud is largest party", publisher: "The Times of Israel", url: "https://www.timesofisrael.com/liveblog_entry/netanyahu-expected-to-demand-mandate-to-form-government-if-likud-is-largest-party-even-if-eisenkots-bloc-is-larger-report/", date: "2026-10-28" },
    { title: "Israel faces weeks of political wrangling after deadlocked election", publisher: "Axios", url: "https://www.axios.com/2026/10/28/israel-elections-netanyahu-eisenkot-results-deadlock", date: "2026-10-28" },
    { title: "Israel election results: Netanyahu and rival face tough battle for power with most votes counted", publisher: "CNN", url: "https://www.cnn.com/2026/10/28/world/live-news/israel-election-result-live-latest-netanyahu-eisenkot-intl", date: "2026-10-28" }
  ]
});

window.POLITICS.addUpdate({
  id: "us-2026-11-04-midterms",
  unit: "us",
  date: "2026-11-04",
  title: "Midterms: Democrats win the House and the Senate",
  md:
    "Democrats won control of both chambers of Congress in the midterm elections on 3 November. The Associated Press called the Senate for Democrats shortly before midnight, CNBC and Forbes reported. NBC News counted 54 Democratic seats to 44 Republican, a net gain of seven, with two races still too close to call: in Mississippi, Democrat Scott Colom narrowly led Senator Cindy Hyde-Smith, and in Alaska, Senator Dan Sullivan and Democrat Mary Peltola were separated by a few thousand votes with many ballots left to count. Seats the AP called as Democratic gains include Ohio (Sherrod Brown), North Carolina (Roy Cooper), Iowa (Josh Turek) and Texas (James Talarico). NBC News and ABC News projected a Democratic majority in the House, where Hakeem Jeffries is expected to become Speaker in January; counting continues in many districts. Even with 54 seats, Democrats remain short of the 60 votes needed to overcome a filibuster, MS NOW noted.\n\n" +
    "In the governors' races, Democrat Gina Hinojosa defeated Governor Greg Abbott in Texas, the AP and CBS News projected, and becomes the state's first Democratic governor since Ann Richards left office in 1995; the Texas Tribune reported that Abbott conceded. In Ohio, ABC News projected that Democrat Amy Acton beat Vivek Ramaswamy. NBC News projected that Josh Shapiro held Pennsylvania for the Democrats.\n\n" +
    "President Trump told Fox News he was \"a little bit surprised\" by the results and said Republicans would have done better had he been on the ballot, ABC News reported; Axios reported that he said he was \"absolutely willing to accept\" them and wanted to make deals with Democratic leaders. Vice President JD Vance blamed the war with Iran: \"The reason we lost is the war,\" he wrote on X, according to NBC News and Forbes, while Trump defended the war and said he would do it again. For Trump's last two years, a Democratic House and Senate can block his bills and nominees and open investigations, while his veto, which Congress can override only with two-thirds of both chambers, can block theirs.",
  sources: [
    { title: "Midterms 2026 highlights: Democrats win control of Congress", publisher: "NBC News", url: "https://www.nbcnews.com/politics/2026-election/live-blog/midterm-election-results-2026-news-trump-live-updates-rcna605763", date: "2026-11-04" },
    { title: "U.S. Senate Election 2026 Live Results: Democrats Win Majority", publisher: "NBC News", url: "https://www.nbcnews.com/politics/2026-elections/senate-results", date: "2026-11-04" },
    { title: "2026 midterm elections: Democrats projected to gain control of House and Senate", publisher: "ABC News", url: "https://abcnews.com/Politics/balance-power-congress-stake-2026-midterm-elections/story?id=137777679", date: "2026-11-04" },
    { title: "2026 midterm election results: House, Senate live updates", publisher: "CNBC", url: "https://www.cnbc.com/2026/11/04/2026-midterm-election-results-live-updates.html", date: "2026-11-04" },
    { title: "Midterm Election Results (Live Updates): Democrats Sweep House And Senate, Some Races Still Too Close To Call", publisher: "Forbes", url: "https://www.forbes.com/sites/saradorn/2026/11/04/midterm-election-results-live-updates-democrats-sweep-house-and-senate-some-races-still-too-close-to-call/", date: "2026-11-04" },
    { title: "Democrats win House and Senate in 2026 midterms, a blow to Trump", publisher: "MS NOW", url: "https://www.ms.now/news/democrats-sweep-house-senate-2026-midterm-election", date: "2026-11-04" },
    { title: "Hinojosa defeats Abbott, makes history as Texas' first Democratic governor in decades", publisher: "CBS News Texas", url: "https://www.cbsnews.com/texas/news/texas-governor-election-2026-greg-abbott-gina-hinojosa-results/", date: "2026-11-04" },
    { title: "Democrat Gina Hinojosa defeats Greg Abbott for Texas governor", publisher: "The Texas Tribune", url: "https://www.texastribune.org/2026/11/03/texas-governor-greg-abbott-gina-hinojosa-election/", date: "2026-11-03" },
    { title: "Ohio 2026 live midterm results: Democrat Acton beats Ramaswamy in acrimonious governor's race", publisher: "ABC News", url: "https://abcnews.com/Politics/ohio-2026-live-midterm-election-results/story?id=136761684", date: "2026-11-04" },
    { title: "Trump says he was 'a little bit surprised' after Democrats' big win in midterms", publisher: "ABC News", url: "https://abcnews.com/Politics/trump-bit-surprised-after-democrats-big-win-midterms/story?id=137835787", date: "2026-11-04" },
    { title: "Trump says GOP lost because he wasn't on ballot, is \"willing to accept\" results", publisher: "Axios", url: "https://www.axios.com/2026/11/04/trump-republicans-midterms-2026-landslide-blue-wave", date: "2026-11-04" },
    { title: "Vance says the 'real reason' for GOP rout was anger over Iran war", publisher: "NBC News", url: "https://www.nbcnews.com/politics/2026-election/vance-says-ranger-iran-war-caused-gop-midterm-losses-rcna607446", date: "2026-11-04" },
    { title: "Vance Blames Republican Midterm Losses On Iran War: 'Everyone Knows Why We Lost'", publisher: "Forbes", url: "https://www.forbes.com/sites/conormurray/2026/11/04/vance-blames-republican-midterm-losses-on-iran-war-everyone-knows-why-we-lost/", date: "2026-11-04" }
  ]
});

window.POLITICS.addUpdate({
  id: "us-2026-11-07-still-counting",
  unit: "us",
  date: "2026-11-07",
  title: "Midterms, four days on: a big House majority, two Senate seats still open",
  md:
    "Counting has widened the Democrats' House majority. NBC News's tally on 6 November gave Democrats 252 seats and Republicans 162, with 21 still uncalled; 218 is a majority. CNN's decision desk projected that Democrats had won more than 250 seats, and CNBC reported that Republicans did not flip a single Democratic-held seat.\n\n" +
    "Mississippi's Senate race is still uncalled. On the third day of counting, WDAM reported, Democrat Scott Colom had 464,926 votes to Senator Cindy Hyde-Smith's 463,788, a lead of about 1,100, with roughly 3,600 mail ballots outstanding and until 10 November for voters to fix problems with affidavit ballots. The state has no formal recount procedure, its secretary of state's office told ABC News, so a disputed result could go to the courts; Mississippi Today reported that both campaigns have sent lawyers to watch the count.\n\n" +
    "Alaska is still uncalled too. Democrat Mary Peltola led Senator Dan Sullivan by a few hundred votes as of Wednesday, Alaska Public Media reported. Alaska accepts overseas ballots for 15 days after the election and uses ranked-choice voting, so if nobody reaches a majority of first choices, the ranked count is expected around 18 November, PBS NewsHour (AP) reported. Democrats hold 54 Senate seats; winning both open races would give them 56.",
  sources: [
    { title: "U.S. House Elections 2026 Live Results: Democrats Win Control", publisher: "NBC News", url: "https://www.nbcnews.com/politics/2026-elections/house-results", date: "2026-11-06" },
    { title: "2026 Midterm Election Results: Democrats projected to win over 250 House seats", publisher: "CNN", url: "https://www.cnn.com/2026/11/05/politics/live-news/midterm-election-congress", date: "2026-11-05" },
    { title: "Democrats sweep 2026 midterms; Republicans fail to flip a single seat", publisher: "CNBC", url: "https://www.cnbc.com/2026/11/04/democrats-2026-midterm-election-results.html", date: "2026-11-04" },
    { title: "Colom leads Senate race against Hyde-Smith on day 3 of ballot counting", publisher: "WDAM", url: "https://www.wdam.com/2026/11/05/colom-leads-senate-race-against-hyde-smith-day-3-ballot-counting/", date: "2026-11-05" },
    { title: "What to know about recounts in Mississippi with razor-thin margin in Senate race", publisher: "ABC News", url: "https://abcnews.com/Politics/recounts-mississippi-razor-thin-margin-senate-race/story?id=137844445", date: "2026-11-05" },
    { title: "Colom v Hyde-Smith: What's next in the Mississippi Senate race?", publisher: "Mississippi Today", url: "https://mississippitoday.org/2026/11/05/thousands-of-affidavit-ballots-outstanding-in-mississippi-senate-election-campaigns-prepare-for-legal-fight/", date: "2026-11-05" },
    { title: "Sullivan and Peltola locked in tight U.S. Senate race as more results come in", publisher: "Alaska Public Media", url: "https://alaskapublic.org/news/politics/elections/2026-11-03/peltola-takes-early-lead-in-alaskas-u-s-senate-race", date: "2026-11-04" },
    { title: "Alaskans are waiting for more votes in Senate and governor's races. Both could go to ranked tabulations", publisher: "PBS NewsHour (AP)", url: "https://www.pbs.org/newshour/politics/alaskans-are-waiting-for-more-votes-in-senate-and-governors-races-both-could-go-to-ranked-tabulations", date: "2026-11-05" }
  ]
});

window.POLITICS.addUpdate({
  id: "za-2026-11-07-local-elections",
  unit: "za",
  date: "2026-11-09",
  title: "Local elections: the ANC first but down to 31%, big cities hung",
  md:
    "The ANC came first in South Africa's local elections on 4 November but lost ground again. In the final results the Electoral Commission (IEC) declared on 8 November, the ANC won 30.76% of the vote and 3,246 council seats, the DA 24.64% and 1,695 seats, the MK Party 9.76%, the EFF 6.22% and ActionSA 5.67%, The Citizen reported; in the 2021 local elections the ANC had won about 46%. The ANC won outright control of 53 municipalities and the DA of 12. About 14.9 million people voted, The Witness reported from the IEC's figures.\n\n" +
    "Of the four biggest cities, only Cape Town has a majority: the DA won 133 of its 235 seats. Johannesburg is hung, with the DA on 91 of 270 seats (up from 71 in 2021), the ANC on 63 (down from 91) and ActionSA on 43, IOL reported. Tshwane is hung too, with the DA on 74 of 214 seats, ActionSA 48 and the ANC 44. In eThekwini (Durban), the MK Party became the largest party with 86 of 223 seats but fell short of a majority, the Sunday Tribune reported, ahead of the DA and the ANC. Parties have two weeks from the declaration to form governments in the hung councils.\n\n" +
    "The results put strain on the [[coalition-government|government of national unity]], in which the ANC and DA have governed together since 2024. President Cyril Ramaphosa said the ANC accepted the results \"with humility\", eNCA reported. ANC secretary-general Fikile Mbalula called the result \"catastrophic\" and questioned whether the DA still shared the national government's principles, The Citizen reported, while DA leader Geordin Hill-Lewis proposed \"governments of local unity\" for hung councils. EFF leader Julius Malema blamed the ANC's partnership with the DA for its losses, local media reported.",
  sources: [
    { title: "ANC tops 2026 local government election results as Ramaphosa warns parties ahead of coalition talks", publisher: "The Citizen", url: "https://www.citizen.co.za/news/anc-2026-local-government-election-ramaphosa-coalition/", date: "2026-11-08" },
    { title: "2026 election final results announced", publisher: "BusinessTech", url: "https://businesstech.co.za/news/government/883205/final-2026-election-results-announced/", date: "2026-11-08" },
    { title: "2026 local election results: IEC confirms 14,9 million voters cast ballots", publisher: "The Witness", url: "https://witness.co.za/news/kzn/2026/11/08/2026-local-election-results-iec-confirms-149-million-voters-cast-ballots/", date: "2026-11-08" },
    { title: "The elections aftermath: Coalition battles loom as ANC loses ground and DA dominates metros", publisher: "IOL", url: "https://iol.co.za/lge2026/2026-11-08-the-elections-aftermath-coalition-battles-loom-as-anc-loses-ground-and-da-dominates-metros/", date: "2026-11-08" },
    { title: "Coalition battles loom in Gauteng's three metros", publisher: "The Star (IOL)", url: "https://iol.co.za/the-star/news/2026-11-09-coalition-battles-loom-in-gautengs-three-metros/", date: "2026-11-09" },
    { title: "MK Party wins 86 seats in eThekwini but falls short of majority", publisher: "Sunday Tribune", url: "https://sundaytribune.co.za/lge2026/2026-11-08-mk-party-wins-86-seats-in-ethekwini-but-falls-short-of-majority/", date: "2026-11-08" },
    { title: "Ramaphosa says ANC accepts election results with humility", publisher: "eNCA", url: "https://www.enca.com/news-top-stories-videos/ramaphosa-says-anc-accepts-election-results-humility", date: "2026-11-08" },
    { title: "South Africa's ANC suffers setback in local elections", publisher: "Al Jazeera", url: "https://www.aljazeera.com/news/2026/11/8/south-africas-anc-suffers-setback-in-local-elections", date: "2026-11-08" },
    { title: "ANC faces coalition scramble after electoral rout as control of key metros slips away", publisher: "Daily Maverick", url: "https://www.dailymaverick.co.za/article/2026-11-07-anc-faces-coalition-scramble-after-electoral-rout-as-control-of-key-metros-slips-away/", date: "2026-11-07" }
  ]
});

window.POLITICS.addUpdate({
  id: "tw-2026-11-29-local-elections",
  unit: "tw",
  date: "2026-11-29",
  title: "Local elections: the DPP doubles its count and takes Taichung, the KMT holds Taipei",
  md:
    "The opposition Kuomintang (KMT) won 11 of the 22 mayor and county magistrate races in Taiwan's local elections on 28 November, President Lai Ching-te's Democratic Progressive Party (DPP) 10, and an independent backed by the KMT and the Taiwan People's Party (TPP) one, The Spokesman-Review (Bloomberg) reported when counting ended. The DPP had won only five in 2022, when the KMT took 14. The DPP's Ho Hsin-chun flipped Taichung, defeating the KMT's Johnny Chiang, and the DPP held Kaohsiung and Tainan, Focus Taiwan reported.\n\n" +
    "In Taipei, the KMT's Chiang Wan-an won a second term with about 54% of the vote against the DPP's Puma Shen, who conceded, according to RTI's count and Al Jazeera. The KMT also held New Taipei, where former deputy mayor Lee Szu-chuan was elected, RTI reported, and Taoyuan, where Chang San-cheng was re-elected. KMT chairwoman Cheng Li-wun said narrow margins in Hualien and Yunlin could justify recounts.\n\n" +
    "Lai thanked the civil servants who ran the vote and congratulated the winners, Focus Taiwan reported. Cheng promised a review in every city, county and constituency and said the party had to start preparing at once for the 2028 presidential and legislative elections. Bloomberg wrote that the rebound may give Lai some solace midway through his first term, despite losing the capital; Lai is expected to run again in 2028, and outgoing Taichung mayor Lu Shiow-yen is seen as a possible KMT frontrunner.",
  sources: [
    { title: "Taiwan's ruling party flips key city in decade-best local vote", publisher: "The Spokesman-Review (Bloomberg)", url: "https://www.spokesman.com/stories/2026/nov/28/taiwans-ruling-party-flips-key-city-in-decade-best/", date: "2026-11-28" },
    { title: "Lai hails democratic process; KMT pledges self-review after local elections", publisher: "Focus Taiwan", url: "https://focustaiwan.tw/politics/202611290002", date: "2026-11-29" },
    { title: "Taiwan local elections live results", publisher: "Focus Taiwan", url: "https://focustaiwan.tw/politics/202611285002", date: "2026-11-28" },
    { title: "Election Results: 2026 Taiwan Local Elections", publisher: "Radio Taiwan International", url: "https://election2026.rti.org.tw/en/results.html", date: "2026-11-28" },
    { title: "Taiwan opposition party wins re-election in Taipei mayoral race", publisher: "Al Jazeera", url: "https://www.aljazeera.com/news/2026/11/28/taiwan-opposition-party-wins-re-election-in-taipei-mayoral-race", date: "2026-11-28" },
    { title: "Party leaders respond to Taiwan local election results", publisher: "Taiwan News", url: "https://www.taiwannews.com.tw/news/6482261", date: "2026-11-29" }
  ]
});

window.POLITICS.addUpdate({
  id: "au-2026-11-29-victoria",
  unit: "au",
  date: "2026-11-29",
  title: "Victoria: the Coalition wins in a landslide, ending 12 years of Labor government",
  md:
    "The Liberal–National Coalition won Victoria's state election on 28 November in a landslide, ending 12 years of Labor government, ABC News reported. Liberal leader Jess Wilson will become Victoria's 51st premier and the first woman elected to the job at a state election. Premier Ben Carroll, who replaced Jacinta Allan as Labor leader in July, lost his own seat, the ABC reported.\n\n" +
    "The Victorian Electoral Commission has not yet declared any seats, and the ABC's projections were still moving on 29 November, with many seats in doubt. Labor was on track for only a handful of seats in the 88-seat Legislative Assembly, and the Greens, who won Preston, could finish with more seats than Labor and become the official opposition, the first time that would happen in any Australian parliament, the ABC reported.\n\n" +
    "One Nation, which polled above 20% before the vote, was ahead in several Labor-held seats in Melbourne's outer west and north, including Melton, Sunbury and Lara, but its state leader Warren Pickering was not expected to win Pakenham, according to the ABC's count. How many seats One Nation finally wins, and who leads the opposition, will depend on preference counts expected to take days.",
  sources: [
    { title: "Victorian election 2026 updates: Coalition wins in landslide, Labor faces wipe-out after 12 years in power", publisher: "ABC News", url: "https://www.abc.net.au/news/2026-11-28/victorian-election-live-updates-voting-results-seat-count/107418038", date: "2026-11-28" },
    { title: "Victorian election results: Jess Wilson begins work as count casts uncertainty over Labor opposition", publisher: "ABC News", url: "https://www.abc.net.au/news/2026-11-29/vic-election-results-jess-wilson-liberal-victory-one-nation/107438988", date: "2026-11-29" },
    { title: "Victorian Election 2026 Live Results", publisher: "ABC News", url: "https://www.abc.net.au/news/elections/vic/2026/results", date: "2026-11-29" }
  ]
});
