/**
 * Types for everything the BallotData API sends and accepts.
 *
 * They follow the OpenAPI description at https://api.ballotdata.ai/openapi.json.
 * Field names are kept exactly as the API sends them (snake_case), so what you
 * see in the API reference is what you get here.
 *
 * @module
 */

// ---------------------------------------------------------------- scalars

/** A two-letter USPS state code, e.g. `"CA"`. D.C. and territories are included. */
export type StateCode = string;

/** A calendar date as `YYYY-MM-DD`. */
export type DateString = string;

/** A time as ISO 8601, e.g. `"2026-10-14T21:07:33.512Z"`. */
export type DateTimeString = string;

/**
 * Language for ballot text.
 *
 * - `en`: English (the default).
 * - `es`: Spanish ballot text (titles, choices, measure text, statements) where the state publishes it;
 *   English where it doesn’t. Names are never translated.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#lang
 */
export type Lang = 'en' | 'es';

/**
 * Level of the district a contest is voted in.
 *
 * - `federal`: The whole country, or a U.S. House district.
 * - `state`: A whole state, or a state legislative, judicial or other state district.
 * - `county`: A county (a parish in Louisiana, a borough in Alaska) or a district within one.
 * - `city`: A city, town, township, village or borough, or a ward or council district within one.
 * - `school`: A school district, community college district, or a trustee area within one.
 * - `special`: A special district: water, fire, hospital, park, transit, port, conservation and the like.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#district-level
 */
export type Level = 'federal' | 'state' | 'county' | 'city' | 'school' | 'special';

/**
 * What a contest decides.
 *
 * - `candidate`: A race for an office: voters choose among candidates.
 * - `measure`: A ballot measure (proposition, amendment, bond, tax, referendum or initiative): voters
 *   answer Yes or No.
 * - `retention`: A judicial retention question: should this judge stay in office? Voters answer Yes or No.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#contest-kind
 */
export type ContestKind = 'candidate' | 'measure' | 'retention';

/**
 * How votes are cast in a contest.
 *
 * - `plurality`: Vote for one: the candidate with the most votes wins (or goes to a runoff where a
 *   majority is required).
 * - `multi_seat`: Vote for up to N (votes_allowed): several seats are filled at once and the top N win.
 * - `ranked_choice`: Ranked choice: voters rank up to ranks_allowed candidates; endorsements carry the
 *   endorser’s rank 1, 2, 3…. rcv_rounds holds the official tabulation once there is one.
 * - `approval`: Approval voting: voters mark every candidate they approve of; the most-approved win
 *   (Fargo, St. Louis).
 * - `yes_no`: A Yes or No question: every measure and retention question.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#vote-method
 */
export type VoteMethod = 'plurality' | 'multi_seat' | 'ranked_choice' | 'approval' | 'yes_no';

/**
 * Kind of election.
 *
 * - `general`: A general election: the November election (or a state’s regular election day) that fills
 *   offices and decides measures.
 * - `primary`: A primary: voters choose each party’s nominee, or (in top-two and Louisiana-style states)
 *   the candidates who go on to the general.
 * - `special`: A special election held outside the regular schedule, usually to fill a vacancy or decide a
 *   measure.
 * - `special_primary`: The primary for a special election.
 * - `runoff`: A runoff between the leading candidates when no one won the earlier round outright (the
 *   share needed is in the contest’s details.majority_required or vote_required).
 * - `consolidated`: Several jurisdictions’ elections held together on one ballot (a city and school
 *   election on the same day, for example); details.consolidated_with names them.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#election-type
 */
export type ElectionType = 'general' | 'primary' | 'special' | 'special_primary' | 'runoff' | 'consolidated';

/**
 * How a state runs its primaries.
 *
 * - `none`: No primary system is recorded for this election.
 * - `closed`: Only voters registered with a party may vote in its primary.
 * - `semi_closed`: A party’s registered voters, plus unaffiliated voters who choose that party’s ballot.
 * - `open`: Any registered voter may choose any one party’s ballot.
 * - `top_two`: Every candidate is on one primary ballot whatever their party, and the top two go on to the
 *   general (Washington, California).
 * - `top_four`: Every candidate is on one primary ballot, and the top four go on to a ranked-choice
 *   general (Alaska).
 * - `nonpartisan`: Candidates run without party labels; the leading candidates go on, or a majority wins
 *   outright.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#primary-system
 */
export type PrimarySystem = 'none' | 'closed' | 'semi_closed' | 'open' | 'top_two' | 'top_four' | 'nonpartisan';

/**
 * An answer on a measure or retention question.
 *
 * - `yes`: The Yes line of a measure or retention question. On an endorsement: the endorser says vote Yes.
 * - `no`: The No line. On an endorsement: the endorser says vote No.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#measure-answer
 */
export type MeasureAnswer = 'yes' | 'no';

/**
 * The election stage an endorsement is for.
 *
 * - `general`: The endorsement is for a general, special or consolidated election.
 * - `primary`: The endorsement is for a primary or special primary.
 * - `runoff`: The endorsement is for a runoff.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#stage
 */
export type EndorsementStage = 'general' | 'primary' | 'runoff';

/**
 * What kind of race a candidate contest is.
 *
 * - `regular`: An election for a full term on the regular schedule.
 * - `special`: An election for the rest of an unexpired term, or a contest in a special election.
 * - `recall`: A recall: whether to remove an officeholder before the term ends (and, where the ballot has
 *   one, who replaces them).
 * - `retention`: A judicial retention question.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#race-type
 */
export type RaceType = 'regular' | 'special' | 'recall' | 'retention';

/**
 * A printed candidate's status in a contest (API 1.14.0).
 *
 * - `on_ballot`: Printed; no result yet, or the result names no winner.
 * - `withdrew_still_on_ballot`: Withdrew after the ballot was printed (`withdrawn` is true).
 * - `advanced`: Won this primary stage and goes on to the next one.
 * - `won`: Won the race (a general, special, runoff or consolidated election).
 * - `lost`: The certified result names winners and this candidate isn't one.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#choice-status
 */
export type ChoiceStatus = 'on_ballot' | 'withdrew_still_on_ballot' | 'advanced' | 'won' | 'lost';

/**
 * Where a candidacy that isn't a printed line stands (API 1.14.0).
 *
 * - `declared`: Announced or filed, but hasn't qualified for the ballot (yet).
 * - `withdrew`: Withdrew before the ballot was printed, so the name isn't on it.
 * - `disqualified`: Removed by an election office or a court.
 * - `qualified`: A write-in candidate whose write-in votes will be counted by name.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#candidacy-status
 */
export type CandidacyStatus = 'declared' | 'withdrew' | 'disqualified' | 'qualified';

/**
 * How a party switch is known: `announced` (dated by the person or an official record) or
 * `ballot` (they ran under one party, then later under another).
 */
export type PartyChangeBasis = 'announced' | 'ballot';

/** How a person's candidate records were found to be one person. */
export type PersonLinkBasis = 'ids' | 'seat' | 'district' | 'manual' | 'single';

/** What kind of name a person's other name is. */
export type PersonNameKind = 'ballot' | 'former' | 'nickname' | 'alias';

/**
 * Why a contest is not printed on the ballot (`on_ballot` is false).
 *
 * - `unopposed`: No more candidates filed than seats, so the state or county left the race off the ballot
 *   and declared them elected.
 * - `cancelled`: Left off the ballot for another reason: nobody filed, the seat was filled by appointment,
 *   or the election was called off.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#off-ballot-reason
 */
export type OffBallotReason = 'unopposed' | 'cancelled';

/**
 * The office a contest fills, normalized across states.
 *
 * - `president`: President of the United States (with the vice president on the same ticket).
 * - `us_senator`: U.S. Senator.
 * - `us_representative`: U.S. Representative, or a non-voting delegate to the House.
 * - `governor`: Governor.
 * - `lieutenant_governor`: Lieutenant governor.
 * - `attorney_general`: State attorney general.
 * - `secretary_of_state`: Secretary of state.
 * - `state_treasurer`: State treasurer.
 * - `state_auditor`: State auditor, comptroller or controller.
 * - `state_superintendent`: State superintendent of public instruction (the elected head of state
 *   schools).
 * - `insurance_commissioner`: State insurance commissioner.
 * - `agriculture_commissioner`: State agriculture commissioner.
 * - `land_commissioner`: State land commissioner (public lands).
 * - `labor_commissioner`: State labor commissioner.
 * - `utility_commission`: A state utility, public service or corporation commission seat.
 * - `university_board`: A state university board of regents or trustees seat.
 * - `state_board_of_education`: A state board of education seat.
 * - `state_senator`: State senator (the upper house of the legislature; Nebraska’s one-house Legislature
 *   too).
 * - `state_representative`: State representative, assemblymember or delegate (the lower house).
 * - `state_supreme_court`: A justice of the state’s highest court.
 * - `state_appellate_court`: A judge of a state intermediate appeals court.
 * - `trial_court`: A judge of a general trial court: superior, district, circuit, county or probate court.
 * - `municipal_court`: A city or municipal court judge.
 * - `magistrate`: A magistrate.
 * - `justice_of_the_peace`: A justice of the peace.
 * - `court_clerk`: Clerk of a court.
 * - `mayor`: Mayor.
 * - `local_executive`: Another elected local chief executive: county executive or judge-executive, borough
 *   or parish president, first selectman, town or township supervisor, village president.
 * - `city_council`: A city, town, village or borough council, select board or board of aldermen seat.
 * - `county_legislature`: A county commission, board of supervisors, county council, quorum or fiscal
 *   court, or police jury seat.
 * - `neighborhood_council`: A neighborhood body: Washington, D.C.’s Advisory Neighborhood Commissions, for
 *   example.
 * - `school_board`: A school board or board of education seat.
 * - `school_superintendent`: An elected county or district school superintendent.
 * - `college_board`: A community college district board seat.
 * - `special_district_board`: A board of a special district: hospital, fire, park, library, transit, port,
 *   utility and similar.
 * - `water_conservation_board`: A soil and water conservation, water, irrigation, drainage or flood
 *   control district board.
 * - `sheriff`: Sheriff.
 * - `prosecutor`: District attorney, state’s attorney, county attorney or solicitor.
 * - `coroner`: Coroner or medical examiner.
 * - `constable`: Constable (or town sergeant).
 * - `assessor`: Assessor, appraiser or property valuation administrator.
 * - `tax_collector`: Tax collector or tax commissioner.
 * - `treasurer`: A county, city or town treasurer.
 * - `auditor`: A county, city or town auditor, comptroller or controller.
 * - `recorder`: Recorder or register of deeds, wills or probate.
 * - `clerk`: A county, city or town clerk, prothonotary or registrar.
 * - `surveyor`: County surveyor or engineer.
 * - `public_works`: Highway, road or street commissioner, or a public works office.
 * - `police_fire`: An elected police chief, fire chief or marshal.
 * - `other_county_office`: Another county office: public defender, public administrator, jailer, election
 *   director and similar.
 * - `other`: An office that fits none of the types above.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#office-type
 */
export type ContestOfficeType =
  | 'president' | 'us_senator' | 'us_representative'
  | 'governor' | 'lieutenant_governor' | 'attorney_general' | 'secretary_of_state' | 'state_treasurer' | 'state_auditor'
  | 'state_superintendent' | 'insurance_commissioner' | 'agriculture_commissioner' | 'land_commissioner' | 'labor_commissioner'
  | 'utility_commission' | 'university_board' | 'state_board_of_education' | 'state_senator' | 'state_representative'
  | 'state_supreme_court' | 'state_appellate_court' | 'trial_court' | 'municipal_court' | 'magistrate' | 'justice_of_the_peace' | 'court_clerk'
  | 'mayor' | 'local_executive' | 'city_council' | 'county_legislature' | 'neighborhood_council' | 'school_board' | 'school_superintendent'
  | 'college_board' | 'special_district_board' | 'water_conservation_board' | 'sheriff' | 'prosecutor' | 'coroner' | 'constable'
  | 'assessor' | 'tax_collector' | 'treasurer' | 'auditor' | 'recorder' | 'clerk' | 'surveyor' | 'public_works' | 'police_fire'
  | 'other_county_office' | 'other';

/** What office a contest fills, worked out from its title and district. */
export interface ContestOffice {
  type: ContestOfficeType;
  /** State courts are state, whatever district they sit in. */
  level: OfficeLevel;
  branch: OfficeBranch;
}

/**
 * Level of government an office belongs to. State courts are state, whatever district they sit in.
 *
 * - `federal`: A federal office: president, U.S. senator, U.S. representative.
 * - `state`: A statewide or state legislative office, or a state court judge (whatever district the court
 *   sits in).
 * - `local`: A county, city, town, school or special-district office.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#office-level
 */
export type OfficeLevel = 'federal' | 'state' | 'local';

/**
 * Branch of government an office belongs to.
 *
 * - `executive`: Runs government: president, governor, mayor, sheriff, clerk, treasurer and other
 *   officers.
 * - `legislative`: Makes laws or policy as a body: Congress, legislatures, councils, commissions and
 *   boards.
 * - `judicial`: A judge, justice, magistrate or justice of the peace.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#office-branch
 */
export type OfficeBranch = 'executive' | 'legislative' | 'judicial';

/**
 * A topic ballot measures are tagged with.
 *
 * - `taxes`: Taxes: new or changed taxes, levies, millage, fees, assessments and exemptions.
 * - `bonds`: Bonds and borrowing: general obligation bonds, debt, lease-purchase.
 * - `budgets`: Budgets and spending limits: appropriations, revenue and spending caps.
 * - `education`: Education and schools: school funding, facilities, districts and colleges.
 * - `housing`: Housing: affordable housing, rent, homelessness.
 * - `elections`: Elections and voting: how elections are run, voting rules, redistricting.
 * - `government`: Government structure and charters: charter amendments, who appoints whom, how offices
 *   work.
 * - `term_limits`: Term limits for elected officials.
 * - `ethics`: Ethics and transparency: conflicts of interest, open records, campaign finance.
 * - `local_boundaries`: Annexation, incorporation and dissolution: changing a city’s or district’s
 *   boundaries, merging or dissolving one.
 * - `public_safety`: Police, fire and emergency services.
 * - `criminal_justice`: Criminal justice: sentencing, courts, jails, victims’ rights.
 * - `health`: Health care and hospitals.
 * - `mental_health`: Mental health and addiction services.
 * - `environment`: Environment and conservation: open space, pollution, climate.
 * - `energy`: Energy: power generation, fuels, renewables.
 * - `water`: Water and sewer: water supply, treatment and rights.
 * - `transportation`: Transportation and roads: transit, highways, streets.
 * - `parks_recreation`: Parks and recreation.
 * - `libraries`: Libraries.
 * - `land_use`: Land use and zoning: development, planning, growth limits.
 * - `economic_development`: Economic development: business incentives, tourism, development districts.
 * - `cannabis`: Marijuana: legalization, sales, local bans.
 * - `alcohol`: Alcohol: liquor sales, local option (wet/dry) questions.
 * - `gambling`: Gambling: casinos, sports betting, lotteries.
 * - `abortion`: Abortion and reproductive rights.
 * - `civil_rights`: Civil rights: equal rights, discrimination, privacy.
 * - `labor`: Labor and wages: minimum wage, paid leave, unions.
 * - `pensions`: Pensions and public employees: retirement benefits, pay and rules for government workers.
 * - `firearms`: Firearms.
 * - `utilities`: Utilities and broadband: public utilities, franchises, internet service.
 * - `immigration`: Immigration and citizenship.
 * - `veterans`: Veterans’ benefits and services.
 * - `animals`: Animals: animal welfare, hunting, fishing.
 * - `seniors`: Seniors: services and tax relief for older residents.
 * - `children`: Children and families: child care, youth services.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#measure-topic
 */
export type MeasureTopicSlug =
  | 'taxes' | 'bonds' | 'budgets' | 'education' | 'housing' | 'elections' | 'government' | 'term_limits' | 'ethics'
  | 'local_boundaries' | 'public_safety' | 'criminal_justice' | 'health' | 'mental_health' | 'environment' | 'energy'
  | 'water' | 'transportation' | 'parks_recreation' | 'libraries' | 'land_use' | 'economic_development' | 'cannabis'
  | 'alcohol' | 'gambling' | 'abortion' | 'civil_rights' | 'labor' | 'pensions' | 'firearms' | 'utilities' | 'immigration'
  | 'veterans' | 'animals' | 'seniors' | 'children';

export interface MeasureTopic {
  slug: MeasureTopicSlug;
  name: string;
}

/**
 * Level of an officeholder’s office.
 *
 * - `federal`: Congress.
 * - `state`: A statewide office or the state legislature.
 * - `city`: The Council of the District of Columbia.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#officeholder-level
 */
export type OfficeholderLevel = 'federal' | 'state' | 'city';

/**
 * Where a contact detail came from.
 *
 * - `wikidata`: Wikidata (CC0): website and social accounts.
 * - `open_states`: Open States (CC0): an incumbent’s official email, phone, website and social accounts.
 * - `fec_filing`: The campaign committee’s Federal Election Commission filing: its mailing address.
 * - `official_filing`: A state, county or city candidate list or campaign-finance filing.
 * - `campaign_website`: The campaign’s own website.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#contact-source-kind
 */
export type ContactSourceKind = 'wikidata' | 'open_states' | 'fec_filing' | 'official_filing' | 'campaign_website';

/**
 * Offices covered by officeholders.
 *
 * - `us_senator`: U.S. Senator.
 * - `us_representative`: U.S. Representative, or a non-voting delegate.
 * - `governor`: Governor (or D.C.’s mayor).
 * - `lieutenant_governor`: Lieutenant governor.
 * - `attorney_general`: State attorney general.
 * - `secretary_of_state`: Secretary of state.
 * - `chief_election_officer`: The state’s chief election officer, where that isn’t the secretary of state.
 * - `treasurer`: State treasurer.
 * - `auditor`: State auditor or comptroller.
 * - `state_senator`: State senator (upper house).
 * - `state_representative`: State representative, assemblymember or delegate (lower house).
 * - `state_legislator`: A member of a one-house legislature (Nebraska).
 * - `city_council`: A member of the Council of the District of Columbia.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#officeholder-office
 */
export type Office =
  | 'us_senator'
  | 'us_representative'
  | 'governor'
  | 'lieutenant_governor'
  | 'attorney_general'
  | 'secretary_of_state'
  | 'chief_election_officer'
  | 'treasurer'
  | 'auditor'
  | 'state_senator'
  | 'state_representative'
  | 'state_legislator'
  | 'city_council';

/**
 * What happened to an endorsement, in the stream.
 *
 * - `endorsement.created`: A new endorsement.
 * - `endorsement.updated`: An endorsement changed; changed and previous say how.
 * - `endorsement.deleted`: An endorsement was withdrawn or removed.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#event-type
 */
export type EventType = 'endorsement.created' | 'endorsement.updated' | 'endorsement.deleted';

/**
 * What happened to an endorsement: the short form of the event type, used in types filters.
 *
 * - `created`: A new endorsement.
 * - `updated`: An existing endorsement changed; changed lists the fields.
 * - `deleted`: The endorsement was withdrawn by the endorser or removed by us.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#change
 */
export type ChangeType = 'created' | 'updated' | 'deleted';

/**
 * Every error code the API returns, in error.code.
 *
 * - `missing_api_key`: No API key was sent. Send it as Authorization: Bearer <key> (or X-API-Key).
 * - `invalid_api_key`: The key isn’t one we issued: mistyped, cut off, or from another site.
 * - `revoked_api_key`: The key was revoked in the console. Use another key.
 * - `expired_api_key`: The key passed the expiry date set on it.
 * - `ip_not_allowed`: The key is limited to certain addresses and this request came from another.
 * - `account_pending`: The account is waiting for approval.
 * - `account_suspended`: The account is suspended. Write to us.
 * - `account_closed`: The account is closed.
 * - `insufficient_scope`: The key lacks the scope this endpoint needs (data:read, stream:read or
 *   subscriptions:write).
 * - `no_access`: The account’s purchases don’t include this part of the API (the stream, for example), or
 *   they have ended.
 * - `outside_purchase`: The record is in a state or election the account hasn’t bought. The message says
 *   what it does cover.
 * - `invalid_parameter`: A parameter has a value we can’t use: the message names it.
 * - `invalid_cursor`: The cursor isn’t one we gave out. Pass next_cursor back exactly as you got it.
 * - `invalid_filter`: A stream filter parameter is invalid: the message says which.
 * - `invalid_json`: The request body isn’t valid JSON.
 * - `invalid_subscription`: The subscription’s name or filter is invalid: the message says which.
 * - `body_too_large`: The request body is over 100 KB.
 * - `not_found`: Nothing has that id or slug.
 * - `subscription_not_found`: No subscription in your account has that id or name.
 * - `conflict`: A subscription with that name already exists in your account.
 * - `too_many_requests`: Too many requests from one address. Wait for Retry-After seconds.
 * - `too_many_failures`: Too many requests with a missing or wrong key from one address. Wait for
 *   Retry-After seconds.
 * - `rate_limit_exceeded`: Over your plan’s requests a minute. Wait for Retry-After seconds.
 * - `daily_limit_exceeded`: Over your plan’s requests a day (the day is UTC).
 * - `too_many_streams`: Your account already has as many streams open as its plan allows.
 * - `cursor_expired`: The cursor or since time is older than the 7 days of changes the stream keeps. Start
 *   again with from=earliest, and catch up with GET /v1/changes.
 * - `warming_up`: The stream is still loading on this server. Try again in a few seconds.
 * - `server_busy`: This server has too many open streams. Try again.
 * - `not_available`: This data isn’t loaded yet (officeholders or offices, for example). Try again later.
 * - `internal_error`: Something went wrong on our side. Quote request_id when you write to us.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#error-code
 */
export type ErrorCode =
  | 'missing_api_key'
  | 'invalid_api_key'
  | 'revoked_api_key'
  | 'expired_api_key'
  | 'ip_not_allowed'
  | 'account_pending'
  | 'account_suspended'
  | 'account_closed'
  | 'insufficient_scope'
  | 'no_access'
  | 'outside_purchase'
  | 'invalid_parameter'
  | 'invalid_cursor'
  | 'invalid_filter'
  | 'invalid_json'
  | 'invalid_subscription'
  | 'body_too_large'
  | 'not_found'
  | 'subscription_not_found'
  | 'conflict'
  | 'too_many_requests'
  | 'too_many_failures'
  | 'rate_limit_exceeded'
  | 'daily_limit_exceeded'
  | 'too_many_streams'
  | 'cursor_expired'
  | 'warming_up'
  | 'server_busy'
  | 'not_available'
  | 'internal_error';

/** A list parameter: an array, or a comma-separated string. Any value matches. */
export type ListParam<T extends string = string> = T | readonly T[];

// ----------------------------------------------------------- reference data

/** A state, D.C. or territory. */
export interface State {
  /** USPS code, used in `states` filters. */
  code: StateCode;
  /** Two-digit FIPS code, e.g. `"06"`. */
  fips: string;
  /** Full name. */
  name: string;
}

/** A political party. */
export interface Party {
  /** Party slug, e.g. `"democratic"`. */
  slug: string;
  /** Party name. */
  name: string;
  /** Short form as printed, e.g. `"DEM"`. */
  abbreviation: string | null;
}

/** The kind of endorser, as attached to an endorser. */
export interface Category {
  /** Category slug, used in `categories` filters, e.g. `"labor"`. */
  slug: string;
  /** Display name. */
  name: string;
}

/** An endorser category with its count, from {@link EndorserCategoriesResource.list}. */
export interface EndorserCategory {
  /** Category slug, used in `categories` filters. */
  slug: string;
  /** Display name (plural): "Labor". */
  name: string;
  /** One of them: "Labor union". */
  singular_name: string;
  /** Endorsers in this category. */
  endorser_count: number;
}

/** What the API has for one state, from {@link CoverageResource.list}. */
export interface Coverage {
  state: StateCode;
  /** State name. */
  name: string;
  election_count: number;
  contest_count: number;
  /** Of the contests, ballot measures. */
  measure_count: number;
  /** Endorsers with endorsements here. */
  endorser_count: number;
  endorsement_count: number;
  /** Contests with at least one endorsement. */
  endorsed_contest_count: number;
  first_election: DateString | null;
  last_election: DateString | null;
  /** When a contest or endorsement here last changed. */
  updated_at: DateTimeString | null;
}

// ---------------------------------------------------------------- elections

/** Voting rules for an election. Only keys that apply are present. */
export interface ElectionDetails {
  /** Every voter is mailed a ballot. */
  all_mail?: boolean;
  /** Some contests use ranked choice voting. */
  ranked_choice?: boolean;
  /** Candidates can appear on more than one party's line (New York, Connecticut). */
  fusion_voting?: boolean;
  /** A party primary. */
  partisan_primary?: boolean;
  /** Which primary, where a state holds several. */
  primary?: string;
  /** Elections held on the same ballot. */
  consolidated_with?: string | string[];
  /** Date of a runoff, if one is needed. */
  runoff_date?: DateString;
  /** Date of the runoff election. */
  runoff_election_date?: DateString;
  /** Date of the top-two primary that chose these candidates. */
  top_two_primary_date?: DateString;
  /** Louisiana's open (jungle) primary. */
  louisiana_open_primary?: boolean;
  /** Anything else voters should know. */
  note?: string;
  /** A past election kept for its results and history (the November 5, 2024 general, for example). */
  historical?: boolean;
  [key: string]: unknown;
}

/** An election. */
export interface Election {
  id: number;
  /** Slug used in `elections` filters: `<state>-<date>-<type>`, e.g. `"ca-2026-11-03-general"`. */
  slug: string;
  name: string;
  short_name: string | null;
  /** Election day. */
  date: DateString;
  /** State; null for a multi-state election. */
  state: StateCode | null;
  type: ElectionType;
  primary_system: PrimarySystem | null;
  /** Official election page. */
  info_url: string | null;
  details: ElectionDetails;
}

/** An election with counts, from {@link ElectionsResource.list}. */
export interface ElectionSummary extends Election {
  /** Contests on the ballot. */
  contest_count: number;
  /** Endorsements in those contests. */
  endorsement_count: number;
  /** Contests on the ballot with a result. */
  result_count: number;
}

// ---------------------------------------------------------------- results

/**
 * How final a result is.
 *
 * - `unofficial`: Election-night and canvass counts: still changing. We read them again every day until
 *   they’re certified.
 * - `certified`: The canvass is certified: the final official count.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#result-status
 */
export type ResultStatus = 'unofficial' | 'certified';

/**
 * Where a result comes from.
 *
 * - `official`: A state, county, city or federal election office.
 * - `compiled`: Certified official returns compiled by a research group (the MIT Election Data and Science
 *   Lab’s precinct returns), summed to the contest. Used for past elections; official_url links to the
 *   state’s own results where we have them.
 * - `party`: A state or national party’s announcement of the winner, with no vote counts (party_reported
 *   is true). Replaced as soon as an official result appears.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#result-source-kind
 */
export type ResultSourceKind = 'official' | 'compiled' | 'party';

/** One choice's line in a contest's result. */
export interface ChoiceResult {
  /** Votes for this choice. null only on a party-reported result, which names a winner without counts. */
  votes: number | null;
  /** Share of the contest's votes, 0 to 100, as the source gives it. */
  vote_pct: number | null;
  /** true for a winner, false for a choice that lost, null when not decided or not stated (a runoff). */
  winner: boolean | null;
}

/** A line the source reports that isn't a choice on the printed ballot, such as a named write-in. */
export interface OtherResultLine {
  label: string | null;
  votes: number | null;
  /** A write-in candidate. */
  write_in: boolean;
}

/** A contest's result. Each choice's votes are on the choice (`choices[].result`). */
export interface ContestResult {
  status: ResultStatus;
  source_kind: ResultSourceKind;
  /** true when the result is a party's announcement (`source_kind` `party`), not an official count. */
  party_reported: boolean;
  /** Votes cast: the printed choices plus write-ins. null on a party-reported result. */
  total_votes: number | null;
  precincts_reporting: number | null;
  precincts_total: number | null;
  source: {
    /** Who published the result, e.g. "California Secretary of State". */
    name: string;
    /** Where it was published. Every result has one. */
    url: string;
    /** The contest's name in the source. */
    contest_name: string | null;
    /** When the source last updated it, if it says. */
    updated_at: string | null;
  };
  /** For a compiled result, the state's own certified results, where known. */
  official_url: string | null;
  /** Further announcements of the same result. */
  more_sources: { name: string | null; url: string }[];
  write_in_votes: number | null;
  blank_votes: number | null;
  over_votes: number | null;
  under_votes: number | null;
  /** Lines the source reports that aren't on the printed ballot. */
  other_choices: OtherResultLine[];
  /** Ranked choice: the official tabulation's rounds, as the source reports them. */
  rcv_rounds: Record<string, unknown>[] | null;
  notes: string | null;
  /** Registered voters and ballots cast in the jurisdiction; null where none (API 1.8.0). */
  turnout: Turnout | null;
  /** Whether the incumbent kept the seat and whether a partisan seat flipped; null until decided and linked (API 1.9.0). */
  seat_change: SeatChange | null;
  /** When BallotData last read it from the source. */
  fetched_at: string;
}

/** A contest's result in brief, on a {@link CandidateContest}. */
export interface ContestResultBrief {
  status: ResultStatus;
  source_kind: ResultSourceKind;
  party_reported: boolean;
  total_votes: number | null;
  source_url: string;
  /** Whether the incumbent kept the seat and whether a partisan seat flipped (API 1.9.0). */
  seat_change: SeatChange | null;
}

// ------------------------------------------------------------ research data
// API 1.8.0: the district, turnout, candidate and endorser data researchers
// control for. Every value carries its source; null means none is recorded.

/** Where a research value came from. */
export interface ResearchSource {
  /** Who published it. */
  name: string;
  /** Where it was published. */
  url: string;
}

/**
 * How a district's presidential vote was counted:
 * - `official_district`: an election office published it for the district.
 * - `official_county`: the district is a county: its official returns.
 * - `statewide`: the district is the state: its official returns.
 * - `aggregated_precincts`: precinct returns summed (reserved, not used yet).
 */
export type PresidentialVoteMethod = 'official_district' | 'official_county' | 'statewide' | 'aggregated_precincts';

/** The presidential vote within one district in one year. */
export interface PresidentialVote {
  dem_votes: number;
  rep_votes: number;
  /** Every vote for president, write-ins included. */
  total_votes: number;
  /** 100 × dem / (dem + rep). Subtract 50 for the usual lean. */
  dem_two_party_pct: number;
  method: PresidentialVoteMethod;
  source: ResearchSource;
  retrieved_on: DateString;
}

/** A district's partisan lean: the presidential vote in it. null where no official count covers exactly its area. */
export interface DistrictPartisanship {
  president_2016: PresidentialVote | null;
  president_2020: PresidentialVote | null;
  president_2024: PresidentialVote | null;
}

/**
 * American Community Survey 5-year estimates for a district (U.S. Census
 * Bureau, public domain; not endorsed by the Census Bureau). Shares are 0 to
 * 100; medians are null for a district made of several Census areas.
 */
export interface DistrictDemographics {
  /** Last year of the 5-year estimates: 2024 = 2020-2024. */
  acs_year: number;
  population: number | null;
  citizen_voting_age_population: number | null;
  median_household_income: number | null;
  median_age: number | null;
  pct_bachelors_or_higher: number | null;
  pct_white_alone_not_hispanic: number | null;
  pct_black_alone: number | null;
  pct_asian_alone: number | null;
  pct_hispanic: number | null;
  pct_foreign_born: number | null;
  pct_owner_occupied: number | null;
  pct_below_poverty: number | null;
  source: ResearchSource;
  retrieved_on: DateString;
}

/** Registered voters and ballots cast in a contest's jurisdiction for its election. */
export interface Turnout {
  /** null where the source gives none (North Dakota has no registration). */
  registered_voters: number | null;
  ballots_cast: number | null;
  /** The source's own figure, else ballots_cast / registered_voters × 100. Never against voting-age population. */
  turnout_pct: number | null;
  status: ResultStatus;
  source: ResearchSource;
  retrieved_on: DateString;
}

/**
 * Where an endorsement's `first_seen_on` came from:
 * - `page`: the endorsement page's own publication date.
 * - `press_release`: the date on the endorser's press release.
 * - `archive`: the earliest Internet Archive capture (an upper bound; not used yet).
 * - `feed`: the endorser's RSS or Atom feed entry (not used yet).
 */
export type DateSource = 'page' | 'press_release' | 'archive' | 'feed';

/** `held_elected_office`, `prior_office`, `gender` or `veteran`. */
export type BackgroundAttribute = 'held_elected_office' | 'prior_office' | 'gender' | 'veteran';

/**
 * What a background fact rests on:
 * - `our_results`: our election results.
 * - `officeholder_record`: our officeholder records (Open States).
 * - `official_roster`: the Congressional Directory or the congress-legislators list.
 * - `candidate_statement`: the candidate's own words (in `quote`).
 */
export type BackgroundBasis = 'our_results' | 'officeholder_record' | 'official_roster' | 'candidate_statement';

/** Only where an official roster or the candidate's own words state it. */
export type Gender = 'woman' | 'man' | 'nonbinary';

/** One background fact with its source. */
export interface BackgroundSource {
  attribute: BackgroundAttribute;
  /** "true", an office title, or a gender. */
  value: string;
  basis: BackgroundBasis;
  /** The candidate's own words, for a candidate_statement. */
  quote: string | null;
  source: ResearchSource;
  retrieved_on: DateString;
}

/**
 * Prior elected office, gender and military service, only as a source states
 * them. null means unknown, never no. Race, ethnicity, religion and sexual
 * orientation are not collected.
 */
export interface CandidateBackground {
  held_elected_office: boolean | null;
  prior_offices: string[];
  gender: Gender | null;
  veteran: boolean | null;
  sources: BackgroundSource[];
}

/**
 * A published ideology measure:
 * - `dime_cfscore`: Bonica's DIME campaign-finance score (loaded).
 * - `dw_nominate`, `shor_mccarty`: not loaded (their terms don't allow commercial use).
 */
export type IdeologyMeasure = 'dime_cfscore' | 'dw_nominate' | 'shor_mccarty';

/** One published ideology estimate: its authors' estimate, not a fact about the person. */
export interface IdeologyScore {
  measure: IdeologyMeasure;
  /** dime_cfscore: roughly -2 to 2, negative left and positive right. */
  score: number;
  second_dimension: number | null;
  /** Years covered, e.g. "1979-2024". */
  period: string;
  /** The source's key for the person (the FEC candidate id for DIME). */
  person_key: string;
  /** e.g. "ODC-BY 1.0": cite DIME when you use it. */
  license: string;
  source: ResearchSource;
  retrieved_on: DateString;
}

/** A candidate's published ideology scores. Cite Bonica, DIME v4.0 (Stanford University Libraries, ODC-BY 1.0) when you use `dime_cfscore`. */
export interface CandidateIdeology {
  dime_cfscore: number | null;
  scores: IdeologyScore[];
}

/** `fec_committee_id`, `ein`, `irs_subsection`, `union_members`, `olms_file_number`, `founded_year` or `parent_organization`. */
export type EndorserFactKind =
  | 'fec_committee_id'
  | 'ein'
  | 'irs_subsection'
  | 'union_members'
  | 'olms_file_number'
  | 'founded_year'
  | 'parent_organization';

/** One endorser fact with its source. */
export interface EndorserFactSource {
  fact: EndorserFactKind;
  value: string;
  /** The date the fact was true per its source. */
  as_of: DateString;
  source: ResearchSource;
  retrieved_on: DateString;
}

/** An endorser's identifiers and size, from the FEC, the IRS, the Department of Labor and its own About page. */
export interface EndorserFacts {
  fec_committee_ids: string[];
  ein: string | null;
  /** e.g. "501(c)(4)". */
  irs_subsection: string | null;
  /** Members on the union's latest Department of Labor annual report. */
  union_members: number | null;
  union_members_as_of: DateString | null;
  olms_file_number: string | null;
  founded_year: number | null;
  parent_organization: string | null;
  sources: EndorserFactSource[];
}

// ---------------------------------------------------------------- contests

/** The district a contest is voted in. */
export interface District {
  /** District id. Matches an officeholder's `district_id`. */
  id: number;
  /** Open Civic Data division id, used in `districts` filters. */
  ocd_id: string | null;
  name: string;
  level: Level;
  /** statewide, congressional, state_upper, state_lower, county, council, school, … */
  type: string;
  state: StateCode | null;
  /** The presidential vote in the district (API 1.8.0). */
  partisanship: DistrictPartisanship;
  /** ACS estimates for the district; null where there are none (API 1.8.0). */
  demographics: DistrictDemographics | null;
}

/** Facts about a contest. Only keys that apply are present. */
export interface ContestDetails {
  /** Only one candidate is running. */
  uncontested?: boolean;
  /** Candidates appear without a party. */
  nonpartisan?: boolean;
  /** bond, charter_amendment, initiative, referendum, tax, … */
  measure_type?: string;
  /** Share of the vote needed to pass, e.g. "2/3" or "55%". */
  vote_required?: string;
  /** A candidate needs a majority to win outright (else a runoff). */
  majority_required?: boolean;
  /** Dollar amount of a bond or tax measure. */
  amount?: number;
  /** Length of the term, e.g. "4 years". */
  term?: string;
  /** The seat is for the remainder of an unexpired term. */
  short_term?: boolean;
  /** The judge or justice a retention question is about. */
  justice?: string;
  /** Date of a runoff, if one is needed. */
  runoff_date?: DateString;
  /** Stage of a multi-round contest. */
  stage?: string;
  /** Elected by the whole jurisdiction, not by district. */
  elected_at_large?: boolean;
  /** The ballot offers "None of these candidates" (Nevada). */
  none_of_these?: boolean;
  /** The primary nominates a party's candidate. */
  primary_nominating?: boolean;
  /** Number of winners, where it differs from votes_allowed. */
  winners?: number;
  /** Kind of referendum. */
  ref_type?: string;
  /** The candidates are known, but their party lines haven't been checked against a printed ballot yet. */
  party_lines_unverified?: boolean;
  /** `notice` where `description` summarizes an official notice (Ohio) instead of quoting the ballot. */
  question_wording?: string;
  [key: string]: unknown;
}

/** A candidate's name in parts, split from the full name. */
export interface NameParts {
  given: string | null;
  middle: string | null;
  /** Family (last) name, with particles such as "de la" or "Van". */
  family: string | null;
  /** Jr., Sr., II, III, … */
  suffix: string | null;
  /** The name in quotes or parentheses on the ballot. */
  nickname: string | null;
}

/** A candidate's ids in other public systems. */
export interface CandidateIds {
  /** Federal Election Commission candidate id (U.S. House and Senate candidates). */
  fec: string | null;
  /** Congressional Biographical Directory id (sitting members of Congress). */
  bioguide: string | null;
}

export type SocialNetwork = 'facebook' | 'x' | 'instagram' | 'youtube' | 'linkedin' | 'tiktok' | 'threads' | 'bluesky';

/** How to reach a candidate: website and social accounts from Wikidata, the FEC filing address, and the campaign's own site. */
export interface Contact {
  /** Website, from Wikidata or (for an incumbent) the official site. */
  website: string | null;
  email: string | null;
  phone: string | null;
  /** Campaign committee mailing address, from its FEC filing. */
  mailing_address: string | null;
  /** Social accounts (full URLs), from Wikidata or the campaign's own site. Only networks found are present. */
  social: Partial<Record<SocialNetwork, string>>;
  /** Where each detail came from. */
  sources: { url: string; kind: ContactSourceKind; read_on: DateString }[];
}

/** FEC campaign finance totals for one two-year cycle. */
export interface Finance {
  /** The cycle by its last year: 2026 = 2025-2026. */
  cycle: number;
  committee_id: string | null;
  receipts: number;
  disbursements: number;
  cash_on_hand: number;
  debts: number;
  individual_contributions: number | null;
  /** From PACs and other political committees (House and Senate candidates; API 1.18.0). */
  committee_contributions: number | null;
  /** From party committees (House and Senate candidates; API 1.18.0). */
  party_contributions: number | null;
  /** The candidate's own contributions (API 1.18.0). */
  candidate_contributions: number | null;
  /** Loans from the candidate (API 1.18.0). */
  candidate_loans: number | null;
  /** Other loans (API 1.18.0). */
  other_loans: number | null;
  /** Cash on hand at the start of the cycle (API 1.18.0). */
  cash_beginning: number | null;
  /** The FEC's incumbent (`I`), challenger (`C`) or open seat (`O`) status for the cycle (API 1.18.0). */
  incumbent_challenger: FecIncumbentChallenger | null;
  /** The date the totals run through. */
  coverage_end: DateString | null;
  source_url: string;
  /**
   * What individuals gave, from the FEC's file of individual contributions:
   * totals only (no donor names are kept). `null` where not loaded (2026 cycle only so far).
   */
  individual_donors: IndividualDonors | null;
}

/**
 * A donor size band, by the donor's total to the candidate in the cycle:
 * `200_or_less`, `200_to_1000`, `1000_to_3500` (the 2025-2026 limit per election) or
 * `over_3500` (gave for both the primary and the general).
 */
export type DonorSizeBand = '200_or_less' | '200_to_1000' | '1000_to_3500' | 'over_3500';

/**
 * Our grouping of the occupation and employer donors state on FEC filings, by fixed
 * keyword rules: a rough guide, not the FEC's classification.
 */
export type DonorOccupationGroup =
  | 'retired' | 'not_employed' | 'homemaker' | 'student' | 'legal' | 'health' | 'education' | 'finance'
  | 'real_estate' | 'technology' | 'government' | 'clergy_nonprofit' | 'agriculture' | 'construction_trades'
  | 'arts_media' | 'business' | 'other' | 'not_reported';

/** Itemized individual contributions in one bucket. */
export interface DonorBucket {
  /** Dollars. */
  amount: number;
  contributions: number;
  /** Distinct donors (same name and ZIP code); `null` by month. */
  donors: number | null;
}

/**
 * Totals of the individual contributions to a federal candidate's campaign committees in one
 * cycle (joint fundraising committees not counted, as in the FEC's own totals). Federal law bars
 * using contributors' names commercially, so there are no names, addresses, employers or occupations.
 */
export interface IndividualDonors {
  /** Itemized contributions, dollars: donors over $200 in the cycle plus ActBlue/WinRed gifts of any size. */
  itemized: number;
  itemized_contributions: number;
  itemized_donors: number;
  /**
   * The itemized total on the campaign's reports. The FEC adds a report's itemized rows to its bulk
   * file weeks after the totals, so `itemized` and the breakdowns can run short of this.
   */
  itemized_reported: number;
  /** The latest contribution date among the itemized rows the breakdowns count. */
  itemized_through: DateString | null;
  /** Small gifts reported only as a sum, with no donor, state or count. */
  unitemized: number;
  /** Contributions refunded to individuals. */
  refunds: number;
  /** Itemized money and donors from the candidate's state. */
  in_state: { amount: number; donors: number };
  /** Itemized money and donors from other states. */
  out_of_state: { amount: number; donors: number };
  /** Itemized contributions with no state given. */
  unknown_state: number;
  /** Donors by their total to the candidate, smallest band first. */
  by_size: (DonorBucket & { band: DonorSizeBand; donors: number })[];
  /** By the donor's state (USPS code, or `unknown`), largest first. */
  by_state: (DonorBucket & { state: string; donors: number })[];
  /** By occupation group, largest first. */
  by_occupation: (DonorBucket & { group: DonorOccupationGroup; donors: number })[];
  /** By month (`YYYY-MM`, or `unknown`), oldest first. */
  by_month: (DonorBucket & { month: string; donors: null })[];
  /** The date the campaign's reports (`itemized_reported`, `unitemized`) run through. */
  reported_through: DateString | null;
  /** The date of the FEC bulk file read. */
  file_date: DateString;
  /** The FEC bulk file these come from. */
  source_url: string;
}

/** Our grouping of a campaign payment, read from the purpose on its FEC report (/docs/values#spending-category). */
export type SpendingCategory =
  | 'advertising' | 'fundraising' | 'consulting' | 'staff' | 'mail_printing' | 'texts_calls' | 'polling_research'
  | 'processing_fees' | 'compliance_legal' | 'field_events' | 'travel' | 'office_admin' | 'contributions'
  | 'pass_through' | 'other';

/** What a federal campaign spent money on in one cycle: its FEC operating expenditures (API 1.20.0). */
export interface Spending {
  /** The cycle by its last year: 2026 = 2025-2026. */
  cycle: number;
  /** The principal campaign committees (FEC ids) whose payments these are; usually one. */
  committee_ids: string[];
  /** Itemized operating expenditures, dollars. */
  total: number;
  /** Itemized payments counted. */
  payments: number;
  first_on: DateString | null;
  /** The latest payment date in the FEC file we read. */
  last_on: DateString | null;
  /** Spending by category, largest first. */
  categories: { category: SpendingCategory; amount: number; payments: number }[];
  /** The ten businesses and organizations paid most, largest first. Individuals are never listed. */
  top_payees: { name: string; state: string | null; category: SpendingCategory; amount: number; payments: number }[];
  source_name: string;
  retrieved_on: DateString;
  /** The FEC's list of these payments. */
  source_url: string;
}

// ----------------------------------------------------------- outside spending

/** `independent_expenditure` (24- and 48-hour notices) or `communication_cost` (a corporation's or union's Form 7 messages to its members). */
export type OutsideSpendingKind = 'independent_expenditure' | 'communication_cost';
/** Whether the spending was for or against the candidate, as the filer reported it. */
export type SupportOppose = 'support' | 'oppose';

/** One spender's spending for or against a candidate in one cycle, of one kind (API 1.23.0). Not an endorsement. */
export interface OutsideSpendingBySpender {
  kind: OutsideSpendingKind;
  /** The spender's FEC committee id. */
  committee_id: string;
  committee_name: string | null;
  support_oppose: SupportOppose;
  /** Total of the items, dollars. */
  amount: number;
  /** How many items were reported. */
  items: number;
  /** Earliest item: the day it went out (or was paid); a communication cost's transaction date. */
  first_date: DateString | null;
  last_date: DateString | null;
  /** The FEC filing of the latest item. */
  source_url: string;
  /** Our endorsers this committee belongs to. */
  endorsers: { slug: string; name: string }[];
}

/** An endorser's spending for or against one federal candidate in one cycle, of one kind (API 1.23.0). Not an endorsement. */
export interface OutsideSpendingByCandidate {
  kind: OutsideSpendingKind;
  /** Which of the endorser's FEC committees spent it. */
  committee_id: string;
  support_oppose: SupportOppose;
  fec_candidate_id: string | null;
  /** As the filer wrote it. */
  candidate_name: string | null;
  office: 'H' | 'S' | 'P' | null;
  state: string | null;
  district: string | null;
  /** Our candidate records with this FEC id. */
  candidate_ids: number[];
  amount: number;
  items: number;
  first_date: DateString | null;
  last_date: DateString | null;
  source_url: string;
}

/** Outside spending for and against a candidate in one FEC cycle (API 1.23.0). */
export interface CandidateOutsideSpending {
  cycle: number;
  support_total: number;
  oppose_total: number;
  /** By spender, kind and side, largest first. */
  items: OutsideSpendingBySpender[];
}

/** What an endorser's FEC committees spent for and against candidates in one cycle (API 1.23.0). */
export interface EndorserOutsideSpending {
  cycle: number;
  support_total: number;
  oppose_total: number;
  /** By candidate, kind and side, largest first. */
  items: OutsideSpendingByCandidate[];
}

/** `I` incumbent, `C` challenger, `O` open seat. */
export type FecIncumbentChallenger = 'I' | 'C' | 'O';

/** FEC committee type code: `Q` PAC, `O` super PAC, `H`/`S`/`P` campaign committees, `X`/`Y` party committees… (/docs/values#fec-committee-type). */
export type FecCommitteeType = 'C' | 'D' | 'E' | 'H' | 'I' | 'N' | 'O' | 'P' | 'Q' | 'S' | 'U' | 'V' | 'W' | 'X' | 'Y' | 'Z';
/** FEC designation: `A` authorized, `B` lobbyist PAC, `D` leadership PAC, `J` joint fundraiser, `P` principal campaign committee, `U` unauthorized. */
export type FecDesignation = 'A' | 'B' | 'D' | 'J' | 'P' | 'U';
/** A PAC sponsor's kind: `C` corporation, `L` labor organization, `M` membership organization, `T` trade association, `V` cooperative, `W` corporation without capital stock. */
export type FecOrganizationType = 'C' | 'L' | 'M' | 'T' | 'V' | 'W';

/** A committee's FEC totals for one cycle, from the PAC and party summary file (API 1.18.0). */
export interface CommitteeFinance {
  /** The cycle by its last year: 2026 = 2025-2026. */
  cycle: number;
  receipts: number | null;
  individual_contributions: number | null;
  /** From other political committees. */
  committee_contributions: number | null;
  transfers_from_affiliates: number | null;
  disbursements: number | null;
  /** To candidates' and other committees. */
  contributions_to_committees: number | null;
  independent_expenditures: number | null;
  /** Party coordinated expenditures. */
  coordinated_expenditures: number | null;
  transfers_to_affiliates: number | null;
  cash_beginning: number | null;
  cash_on_hand: number | null;
  debts: number | null;
  /** The date the totals run through. */
  coverage_end: DateString | null;
  source_url: string;
}

// ---------------------------------------------------- committee contributions

/** {@link CommitteeContribution.type}: money, goods and services, or party spending coordinated with the candidate (API 1.23.0). */
export type ContributionType = 'contribution' | 'in_kind' | 'coordinated_expenditure';

/** The election a contribution counts toward, as the committee reported it. */
export type ContributionElectionStage = 'primary' | 'general' | 'runoff' | 'special' | 'convention' | 'recount' | 'other';

/** A political committee that gave to candidates (API 1.23.0). */
export interface CommitteeRef {
  /** FEC committee id (C########). */
  fec_committee_id: string;
  /** Registered name, from the FEC committee master file. */
  name: string | null;
  committee_type: FecCommitteeType | null;
  /** The organization that sponsors the committee, as filed. */
  connected_organization: string | null;
  /** The endorser this committee is, or that sponsors it; null if none of ours. */
  endorser: { slug: string; name: string } | null;
}

/** One contribution from a political committee to a federal candidate, as filed with the FEC, from {@link CommitteeContributionsResource.list} (API 1.23.0). */
export interface CommitteeContribution {
  /** The FEC's id for this line of the filing (SUB_ID), as text: too long for a JavaScript number. */
  id: string;
  /** Two-year FEC cycle, by its last year: 2026 = 2025-2026. */
  cycle: number;
  type: ContributionType;
  /** The FEC transaction type: 24K, 24Z or 24C. */
  transaction_type: string;
  /** Dollars; negative for a refund. */
  amount: number;
  date: DateString | null;
  election: { stage: ContributionElectionStage; year: number } | null;
  committee: CommitteeRef;
  candidate: { id: number; full_name: string; fec_candidate_id: string };
  /** The FEC id of the committee that received it, usually the candidate's campaign. */
  recipient_committee_id: string | null;
  /** The FEC report it was on: Q1, M10, 12G, YE, … */
  report_type: string | null;
  /** The page of the filing it is on, at the FEC. */
  source_url: string | null;
}

/** What PACs, parties and other committees gave a federal candidate in one cycle, on {@link CandidateDetail.contributions_from_committees} (API 1.23.0). */
export interface CommitteeContributionsReceived {
  cycle: number;
  /** Net dollars (refunds subtracted). */
  total: number;
  contribution_count: number;
  committee_count: number;
  by_type: { contribution: number; in_kind: number; coordinated_expenditure: number };
  /** The ten committees that gave the most, largest first. */
  top_committees: { committee: CommitteeRef; total: number; contribution_count: number }[];
  /** The candidate's FEC page for the cycle. */
  source_url: string;
}

/** What an endorser's political committees gave federal candidates in one cycle, on {@link EndorserDetail.contributions_to_candidates} (API 1.23.0). */
export interface CommitteeContributionsGiven {
  cycle: number;
  /** Net dollars to every candidate, not only those you can read. */
  total: number;
  contribution_count: number;
  candidate_count: number;
  /** FEC ids of the endorser's committees that gave: its own, and PACs it sponsors. */
  committees: string[];
  /** The ten candidates who got the most, largest first. `candidate` is null for one on no contest you can read. */
  top_candidates: {
    fec_candidate_id: string;
    /** As the FEC lists it: LAST, FIRST. */
    fec_name: string | null;
    candidate: { id: number; full_name: string } | null;
    total: number;
    contribution_count: number;
  }[];
}

/** A political committee registered with the FEC (API 1.18.0). */
export interface FecCommittee {
  /** FEC committee id (C########). */
  id: string;
  name: string;
  committee_type: FecCommitteeType | null;
  designation: FecDesignation | null;
  organization_type: FecOrganizationType | null;
  /** Party affiliation as filed, e.g. DEM. */
  party: string | null;
  /** The organization that sponsors the committee, as filed. */
  connected_organization: string | null;
  /** The candidate (FEC candidate id) the committee is authorized or, for a leadership PAC, sponsored by. */
  sponsor_candidate_id: string | null;
  state: string | null;
  /** Cycles whose FEC committee master lists it. */
  cycles: number[];
  /** The FEC page for the committee. */
  url: string;
  /** Totals, newest cycle first; empty for campaign committees (see the candidate's `finance`). */
  finance: CommitteeFinance[];
}

/** One of an endorser's FEC committees: `fec_id` the endorser itself, `sponsor` a PAC it sponsors. */
export interface EndorserCommittee extends FecCommittee {
  basis: 'fec_id' | 'sponsor';
}

/** One of a candidate's FEC committees. */
export interface CandidateCommittee extends FecCommittee {
  role: 'principal' | 'authorized' | 'joint_fundraising' | 'leadership_pac' | 'other';
}

/** A candidate. */
export interface Candidate {
  id: number;
  full_name: string;
  name: NameParts;
  /** Campaign website. */
  website_url: string | null;
  photo_url: string | null;
  ids: CandidateIds;
  contact: Contact;
}

/** A line a voter can mark: a candidate, or a Yes/No answer. */
export interface Choice {
  /** Choice id: the `choice_id` endorsements refer to. */
  id: number;
  /** As printed: the candidate's ballot name, or Yes / No. */
  label: string;
  /** `yes` or `no` for a measure or retention question; null for a candidate. */
  measure_answer: MeasureAnswer | null;
  /** A special line: `none_of_these` (Nevada). */
  option: 'none_of_these' | null;
  /** Occupation line printed under the name, e.g. "Transit Planner". */
  ballot_designation: string | null;
  /** The candidate withdrew but is still printed on the ballot. */
  withdrawn: boolean;
  /** The candidate holds this seat now: true or false where known, null where not yet (and for a measure answer). */
  incumbent: boolean | null;
  /** For a measure answer: what a Yes (or No) vote means, as the election office words it. */
  vote_meaning: string | null;
  /** Endorsers who endorsed this choice (for a measure: who back this answer). */
  endorsement_count: number;
  /** The candidate; null for a measure answer. */
  candidate: Candidate | null;
  /** The party (or party preference) printed beside the name. */
  party: Party | null;
  /** The party text exactly as printed, where it differs (fusion lines, top-two preferences). */
  party_label: string | null;
  /**
   * Fusion: every party line the candidate is printed on, in ballot order, with votes per line where
   * the source splits them. Empty for a candidate on one line and for measure answers (API 1.14.0).
   */
  party_lines: PartyLine[];
  /** The candidate's status; null for a measure answer (API 1.14.0). */
  status: ChoiceStatus | null;
  /** This choice's votes, once the contest has a result; null before then. */
  result: ChoiceResult | null;
}

/** One party line a candidate is printed on (fusion voting). */
export interface PartyLine {
  /** 1 for the line printed first (usually their own party), then 2, 3… */
  order: number;
  /** The party, where there is a party record for the line. */
  party: Party | null;
  /** The line as printed: "Working Families". */
  label: string;
  /** Votes on this line, where the source reports lines separately. The choice's result.votes is the total. */
  votes: number | null;
}

/** Someone in a race who isn't a printed line: declared, withdrew before printing, disqualified, or a write-in. */
export interface Candidacy {
  id: number;
  name: string;
  /** Their candidate record, where they have one. */
  candidate_id: number | null;
  party: Party | null;
  party_label: string | null;
  status: CandidacyStatus;
  /** A write-in campaign. */
  write_in: boolean;
  /** When they declared, withdrew, were disqualified or qualified. */
  status_date: DateString | null;
  /** Write-in votes counted for them, where the result counts them by name. */
  votes: number | null;
  winner: boolean | null;
  note: string | null;
  /** The official list or notice it comes from. */
  source: { name: string | null; url: string; read_on: DateString | null } | null;
}

/** A party switch. */
export interface PersonPartyChange {
  /**
   * `announced`: the day of the switch. `ballot`: their first election under the new party,
   * so the switch was on or before this day (API 1.15.0; before, the later general's day).
   */
  on: DateString;
  /**
   * `ballot`: their last election under the old party, so the switch was after this day.
   * `null` when `on` is the day of the switch (API 1.15.0).
   */
  after: DateString | null;
  from: Party | null;
  to: Party | null;
  basis: PartyChangeBasis;
  /** `ballot`: the earlier contest, under the old party. */
  prior_contest_id: number | null;
  /** `ballot`: the later contest, under the new party. */
  contest_id: number | null;
  source: { name: string | null; url: string } | null;
  note: string | null;
}

/** The person behind a candidate record, across elections and offices (API 1.14.0). */
export interface Person {
  id: number;
  /** Permanent slug: `client.candidates.list({ person: slug })` finds every record for them. */
  slug: string;
  /** The name they use now. */
  full_name: string;
  link_basis: PersonLinkBasis;
  /** Every candidate record for this person. */
  candidate_ids: number[];
  /** Other names they appeared under, such as a name before marriage. */
  other_names: { name: string; kind: PersonNameKind; first_used: DateString | null; last_used: DateString | null }[];
  /** Party switches, oldest first. */
  party_changes: PersonPartyChange[];
}

/** An endorsement the endorser took back (API 1.14.0). It isn't counted anywhere else. */
export interface RescindedEndorsement {
  /** The id the endorsement had. */
  endorsement_id: number;
  endorser: EndorserRef;
  choice_id: number;
  label: string;
  measure_answer: MeasureAnswer | null;
  rank: number | null;
  statement: string | null;
  source_url: string | null;
  published_on: DateString | null;
  /** When the endorser took it back. */
  rescinded_on: DateString;
  rescinded_source_url: string | null;
  /** What they said when taking it back. */
  rescinded_statement: string | null;
}

/** A contest without its choices, as embedded in an {@link EndorsementDetail}. */
export interface ContestBase {
  id: number;
  /** Title as printed on the ballot. */
  title: string;
  short_title: string | null;
  kind: ContestKind;
  vote_method: VoteMethod;
  /** How many choices a voter may mark (vote for N). */
  votes_allowed: number | null;
  /** Ranked choice: how many choices a voter may rank. */
  ranks_allowed: number | null;
  /** The measure's letter or number: "K", "Prop 1". */
  measure_code: string | null;
  /** A short description or question. For a measure with `ballot_text`, often a summary. */
  description: string | null;
  /** A measure's wording exactly as printed on the ballot; null where BallotData doesn't have it yet. */
  ballot_text: string | null;
  /** The official full text of a measure. */
  full_text_url: string | null;
  /** A candidate contest with no more candidates still running than seats. Always false for measures. */
  unopposed: boolean;
  /**
   * Printed on the ballot. false for a race the state or county left off (usually unopposed, the
   * candidates declared elected); `off_ballot_reason` says why.
   */
  on_ballot: boolean;
  /** Why the contest is not on the ballot; null when `on_ballot` is true. */
  off_ballot_reason: OffBallotReason | null;
  /** Position on the printed ballot. */
  ballot_order: number | null;
  /** For a party primary, the party. */
  party: Party | null;
  details: ContestDetails;
  /** The official source the contest was loaded from. */
  source_url: string | null;
  /** The office a candidate or retention contest fills; null for a measure. */
  office: ContestOffice | null;
  /** The durable seat this contest fills (`client.offices.get(seat.slug)`); null for a measure or a contest not linked yet (API 1.9.0). */
  seat: ContestSeat | null;
  /** regular, special (rest of an unexpired term), recall or retention; null for a measure. */
  race_type: RaceType | null;
  /** Candidates run with a party label; null for a measure or retention question. */
  partisan: boolean | null;
  /** A measure's topics (`client.measureTopics.list()`); empty for candidate contests. */
  topics: MeasureTopicSlug[];
  district: District;
  election: Election;
  /** The election result, once a source has one; null before then. */
  result: ContestResult | null;
}

/** A contest with every choice, in ballot order. */
export interface Contest extends ContestBase {
  choices: Choice[];
  /** People in the race who aren't printed lines: declared, withdrew before printing, disqualified, write-ins (API 1.14.0). */
  other_candidates: Candidacy[];
}

/** One choice an endorser picked, inside a {@link Position}. */
export interface Pick {
  /** The endorsement's id (`client.endorsements.get(id)`). */
  endorsement_id: number;
  /** The {@link Choice} endorsed. */
  choice_id: number;
  /** That choice's label. */
  label: string;
  measure_answer: MeasureAnswer | null;
  /** Ranked choice: 1 for first choice, 2 for second, …; null otherwise. */
  rank: number | null;
  /** What the endorser said about it. */
  statement: string | null;
  /** Where the endorsement was published. */
  source_url: string | null;
  /** When it was published. */
  published_on: DateString | null;
  /** The earliest date it can be shown to have been public; null where undated (API 1.8.0). */
  first_seen_on: DateString | null;
  /** Where first_seen_on came from. */
  date_source: DateSource | null;
  added_by: AddedBy;
  stage: EndorsementStage;
}

/**
 * One endorser's position in a contest: one pick for vote-for-one, up to N
 * for vote-for-N, the ranking for ranked choice, Yes or No for a measure.
 */
export interface Position {
  endorser: EndorserRef;
  picks: Pick[];
}

/** A contest with every endorser's position, from {@link ContestsResource.get}. */
export interface ContestDetail extends Contest {
  /** Every (matching) endorser's position, by endorser name. */
  endorsements: Position[];
  /** Endorsements (from matching endorsers) taken back, by endorser name (API 1.14.0). */
  rescinded_endorsements: RescindedEndorsement[];
}

// ---------------------------------------------------------------- endorsers

/** Who made an endorsement (the short form embedded in other objects). */
export interface EndorserRef {
  id: number;
  /** Used in `endorsers` filters. */
  slug: string;
  name: string;
  category: Category;
  /** Home state; null for national endorsers. */
  state: StateCode | null;
}

/** An endorser, from {@link EndorsersResource.list}. */
export interface Endorser extends EndorserRef {
  description: string | null;
  website_url: string | null;
  logo_url: string | null;
  /** The party, for a party or party club. */
  party: Party | null;
  /** Contests this endorser takes a position in, across every election you can read. A ranked-choice order or vote-for-N slate counts once. */
  endorsement_count: number;
  /** Identifiers and size, with sources (API 1.8.0). */
  facts: EndorserFacts;
}

/** An election an endorser endorsed in, inside {@link EndorserDetail}. */
export interface EndorserElection {
  /** Election slug. */
  election: string;
  name: string;
  date: DateString;
  /** Contests this endorser took a position in. */
  contests: number;
}

/** One endorser with their elections, from {@link EndorsersResource.get}. */
export interface EndorserDetail extends EndorserRef {
  description: string | null;
  website_url: string | null;
  logo_url: string | null;
  party: Party | null;
  /** Contests this endorser takes a position in, across every election you can read. */
  endorsement_count: number;
  /** Identifiers and size, with sources (API 1.8.0). */
  facts: EndorserFacts;
  /** Its FEC committees with their receipts and spending: itself when it is a registered committee, and PACs it sponsors (API 1.18.0). */
  fec_committees: EndorserCommittee[];
  /** What its FEC committees spent for and against federal candidates, newest cycle first. Not endorsements (API 1.23.0). */
  outside_spending: EndorserOutsideSpending[];
  /** What its committees gave federal candidates, per FEC cycle, newest first (API 1.23.0). */
  contributions_to_candidates: CommitteeContributionsGiven[];
  /** Elections the endorser has endorsed in, newest first. */
  elections: EndorserElection[];
}

/** How a set of an endorser's picks did. */
export interface RecordTally {
  /** Contests counted. */
  contests: number;
  /** Top picks in those contests: a ranked-choice first choice, every candidate of a vote-for-N slate, the Yes or No on a measure. */
  picks: number;
  /** Picks whose choice won: elected, advanced, or the measure answer carried. */
  won: number;
  /** Picks whose choice lost. */
  lost: number;
  /** Picks with no winner yet: no result, a result that doesn't name winners, or a runoff to come. */
  undecided: number;
  /** `won / (won + lost)`, 0 to 1; null until a pick is decided. */
  win_rate: number | null;
  /** The average vote share (0 to 100) of the picked choices that have one. */
  avg_vote_pct: number | null;
  /** Picks of a candidate who holds the seat now. */
  incumbent_picks: number;
  incumbent_won: number;
  /** Picks of a candidate known not to hold the seat. Unknown incumbency and measure answers are in neither count. */
  non_incumbent_picks: number;
  non_incumbent_won: number;
}

/** An endorser's track record, from {@link EndorsersResource.record}. */
export interface EndorserRecord {
  endorser: EndorserRef;
  totals: RecordTally;
  /** The same counts for each kind of contest. */
  by_kind: (RecordTally & { kind: ContestKind })[];
  /** The same counts for each election stage. */
  by_stage: (RecordTally & { stage: EndorsementStage })[];
  /** The same counts for each election, newest first. */
  elections: (RecordTally & { election: { slug: string; name: string; date: DateString; type: ElectionType } })[];
}

/** How often one other endorser took the same side. */
export interface AgreementRow {
  endorser: EndorserRef;
  /** Contests both endorsers took a position in. */
  shared_contests: number;
  /** Contests where both made the same top picks. */
  agreed: number;
  /** Contests where their picks overlap but differ (vote-for-N slates). */
  partly_agreed: number;
  /** Contests where they have no top pick in common. */
  disagreed: number;
  /** `agreed / shared_contests`, 0 to 1. */
  agreement_rate: number;
}

/** From {@link EndorsersResource.agreement}. */
export interface EndorserAgreement {
  endorser: EndorserRef;
  /** Contests this endorser took a position in, with the filters applied. */
  contests: number;
  /** Other endorsers, most contests in common first. */
  compared: AgreementRow[];
}

// ------------------------------------------------------------- endorsements

/**
 * How an endorsement got here.
 *
 * - `automatic`: Added by our automatic watch of the endorser’s own website. It only adds a candidate the
 *   endorser’s own page names for that election; source_url is that page.
 * - `staff`: Entered by hand by BallotData staff.
 * - `data_load`: Loaded in one of our researched data passes.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#added-by
 */
export type AddedBy = 'automatic' | 'staff' | 'data_load';

/**
 * The endorsement fields a change can touch.
 *
 * - `choice_id`: The endorser now backs a different choice in the same contest.
 * - `rank`: The ranked-choice rank changed.
 * - `statement`: What the endorser said changed.
 * - `source_url`: Where it was published changed.
 * - `published_on`: The publication date changed.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#changed-field
 */
export type HistoryField = 'choice_id' | 'rank' | 'statement' | 'source_url' | 'published_on';

/** An endorsement's values at one point in time. */
export interface HistoryValues {
  choice_id: number;
  /** That choice's label; null if the choice has since been removed from the ballot. */
  choice_label: string | null;
  rank: number | null;
  statement: string | null;
  source_url: string | null;
  published_on: DateString | null;
}

/** One change to an endorsement, from {@link EndorsementsResource.history}. */
export interface HistoryEntry {
  /** When the change was made. */
  at: DateTimeString;
  change: 'created' | 'updated' | 'deleted';
  /** For `updated`: the fields that changed. */
  changed: HistoryField[];
  /** The values before; null for `created`. */
  before: HistoryValues | null;
  /** The values after; null for `deleted`. */
  after: HistoryValues | null;
}

/** One change to an endorsement, from {@link ChangesResource.list}. */
export interface Change extends HistoryEntry {
  /** The change's id: increasing and unique. */
  id: number;
  endorsement_id: number;
  endorser: { id: number; slug: string | null; name: string | null; category: Category | null };
  contest: { id: number; title: string };
  election: { id: number; slug: string; date: DateString };
}

/**
 * The basics of one endorser's endorsement of one choice, from
 * {@link EndorsementsResource.list}. A ranked-choice endorsement of three
 * candidates is three of these, with ranks 1 to 3. The full record is
 * {@link EndorsementsResource.get}.
 */
export interface Endorsement {
  /** Endorsement id: `client.endorsements.get(id)` has the full record. */
  id: number;
  /** Ranked choice: the rank the endorser gave; null otherwise. */
  rank: number | null;
  /** When it was published. */
  published_on: DateString | null;
  /** The earliest date it can be shown to have been public; null where undated (API 1.8.0). */
  first_seen_on: DateString | null;
  /** Where first_seen_on came from. */
  date_source: DateSource | null;
  added_by: AddedBy;
  stage: EndorsementStage;
  /** Who made the endorsement. */
  endorser: { id: number; slug: string; name: string };
  /** The contest: `client.contests.get(id)` has its choices and every position. */
  contest: { id: number; title: string };
  /** The contest's election. */
  election: { id: number; slug: string; date: DateString };
  /** The choice endorsed: the candidate's ballot name, or Yes / No. */
  choice: { id: number; label: string; measure_answer: MeasureAnswer | null };
}

/** Who made an endorsement, inside {@link EndorsementDetail}. */
export interface EndorsementEndorser extends EndorserRef {
  description: string | null;
  website_url: string | null;
  logo_url: string | null;
  /** The party, for a party or party club. */
  party: Party | null;
}

/** One endorsement in full, from {@link EndorsementsResource.get}. */
export interface EndorsementDetail {
  id: number;
  /** Ranked choice: the rank the endorser gave; null otherwise. */
  rank: number | null;
  /** What the endorser said. */
  statement: string | null;
  /** Where it was published. */
  source_url: string | null;
  published_on: DateString | null;
  /** The earliest date it can be shown to have been public; null where undated (API 1.8.0). */
  first_seen_on: DateString | null;
  /** Where first_seen_on came from. */
  date_source: DateSource | null;
  /** When BallotData collected it. */
  retrieved_at: DateTimeString;
  added_by: AddedBy;
  stage: EndorsementStage;
  endorser: EndorsementEndorser;
  /** The contest with its district, election and voting rules. */
  contest: ContestBase;
  /** The choice with its candidate and party. */
  choice: Choice;
}

// ------------------------------------------------------------ officeholders

/** A person in office now, from Open States. */
export interface Officeholder {
  /** Open States person id; the same across terms and offices. */
  person_id: string;
  name: string;
  given_name: string | null;
  family_name: string | null;
  office: Office;
  /** Title the state uses: "Assemblymember", "Delegate". */
  office_title: string;
  level: OfficeholderLevel;
  state: StateCode;
  /** District as the legislature names it: "12", "1A", "21st Middlesex". */
  district: string | null;
  /** OCD division id of the seat. */
  district_ocd_id: string;
  /** The matching contest {@link District} id, where there is one. */
  district_id: number | null;
  /** Party as published: "Democratic", "Republican/Conservative". */
  party: string | null;
  party_abbreviation: string | null;
  term_start: DateString | null;
  term_end: DateString | null;
  email: string | null;
  /** Office phone (capitol office first). */
  phone: string | null;
  website_url: string | null;
  image_url: string | null;
  /** Offices with their addresses and phones. */
  offices: { classification?: string; address?: string; voice?: string; fax?: string }[];
  /** Social accounts, where known. */
  social: { twitter?: string; facebook?: string; instagram?: string; youtube?: string };
  /** Where the data came from. */
  source_urls: string[];
  /** Last refreshed. */
  updated_at: DateTimeString;
}

/** One officeholder with every seat they hold, from {@link OfficeholdersResource.get}. */
export interface OfficeholderDetail extends Officeholder {
  /** Every seat they hold (rarely more than one). */
  seats: Officeholder[];
}

// ------------------------------------------------------------------ offices
// API 1.9.0: seats that last across elections and redistricting, who held
// each since 2020, and whether each result changed hands.

/**
 * Level of a durable office.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#office-record-level
 */
export type OfficeRecordLevel = 'federal' | 'state' | 'local';

/**
 * How a term began.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#term-how
 */
export type TermHow = 'elected' | 'special_election' | 'appointed' | 'succeeded' | 'retained' | 'holdover' | 'other';

/**
 * How a term ended.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#term-end-reason
 */
export type TermEndReason =
  | 'term_ended'
  | 'resigned'
  | 'died'
  | 'removed'
  | 'recalled'
  | 'appointed_elsewhere'
  | 'elected_elsewhere'
  | 'succeeded_elsewhere'
  | 'seat_abolished'
  | 'other';

/** Where a term's dates come from: the source, the law, or the next holder's start. */
export type TermDatesBasis = 'sourced' | 'statutory' | 'next_holder';

/** Where a term comes from: our certified results, an official record, or an openly licensed dataset. */
export type TermSourceKind = 'results' | 'official' | 'dataset';

/**
 * Whether the holder going in kept the seat.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#seat-outcome
 */
export type SeatOutcome =
  | 'incumbent_reelected'
  | 'incumbent_defeated'
  | 'open_seat'
  | 'new_seat'
  | 'unknown'
  | 'incumbents_reelected'
  | 'mixed';

/** The durable seat a contest fills. */
export interface ContestSeat {
  /** The seat's slug, for `client.offices.get()`. */
  slug: string;
  name: string;
  race_type: RaceType;
  /** A primary nominates and never gives a term. */
  stage: 'general' | 'primary' | 'runoff';
  /** Members this contest elects (1 except for an at-large body). */
  seats_up: number;
}

/** Whether a result kept or changed who holds the seat. */
export interface SeatChange {
  /** The seat's slug. */
  office: string;
  outcome: SeatOutcome;
  partisan: boolean;
  /** Partisan seats: the winner's party differs from the holder's going in. null for nonpartisan seats or an unknown party. */
  flipped: boolean | null;
  /** Who held the seat (or the seats up) on election day. */
  holders_going_in: { name: string; party: string | null; how: TermHow; start_date: DateString | null }[];
  parties_going_in: string[];
  winner_parties: string[];
  incumbents_up: number;
  incumbents_reelected: number;
  incumbents_defeated: number;
  open_seats: number;
  /** The day the seat fell vacant, when it was vacant on election day. */
  vacant_since: DateString | null;
}

/** One version of a seat's district. */
export interface OfficeDistrict {
  /** "…/plan:2020" for lines used before 2022 redistricting. */
  ocd_id: string;
  /** The contest {@link District} id, where there is one. */
  district_id: number | null;
  /** "2020", or null for current lines. */
  plan: string | null;
  valid_from: DateString | null;
  valid_to: DateString | null;
}

/** Who holds a seat now. */
export interface CurrentHolder {
  name: string;
  /** The same for one person across all their terms. */
  person_key: string;
  party: string | null;
  how: TermHow;
  start_date: DateString | null;
  scheduled_end_date: DateString | null;
}

/** A seat (or an at-large body) that lasts across elections. */
export interface OfficeRecord {
  /** Permanent id: the same across elections and redistricting. */
  slug: string;
  name: string;
  office_type: ContestOfficeType;
  level: OfficeRecordLevel;
  branch: OfficeBranch | null;
  state: StateCode | null;
  /** The division the seat belongs to, without a redistricting plan. */
  jurisdiction_ocd_id: string;
  /** "Class 3", "Position 8", "Department 12". */
  seat_label: string | null;
  /** 1, or the size of an at-large body. */
  seats: number;
  term_years: number | null;
  partisan: boolean | null;
  established_on: DateString | null;
  abolished_on: DateString | null;
  /** The seat that replaced it. */
  successor: string | null;
  /** Every version of the seat's district, oldest first. */
  districts: OfficeDistrict[];
  /** Who holds it now; empty while vacant or not known. */
  current_holders: CurrentHolder[];
  updated_at: DateTimeString;
}

/** One person's term in one seat. */
export interface OfficeTerm {
  id: number;
  /** The seat's slug. */
  office: string;
  office_name: string;
  state: StateCode | null;
  name: string;
  /** The same for one person across all their terms: `bioguide:<id>`, `ocd-person/<uuid>` or `name:<st>:<family>-<given>`. */
  person_key: string;
  candidate_id: number | null;
  bioguide_id: string | null;
  openstates_person_id: string | null;
  party: string | null;
  party_changes: { on: DateString; party_slug: string }[];
  how: TermHow;
  start_date: DateString | null;
  /** null while serving or not known. */
  end_date: DateString | null;
  scheduled_end_date: DateString | null;
  end_reason: TermEndReason | null;
  dates_basis: TermDatesBasis | null;
  election_date: DateString | null;
  /** The contest that gave the term. */
  contest_id: number | null;
  district_ocd_id: string | null;
  district_id: number | null;
  source: { kind: TermSourceKind; name: string; url: string; license: string | null; retrieved_on: DateString | null };
  updated_at: DateTimeString;
}

/** One seat with every term and contest, from {@link OfficesResource.get}. */
export interface OfficeDetail extends OfficeRecord {
  /** Every term, oldest first. */
  terms: OfficeTerm[];
  /** Every contest for the seat, oldest first. */
  contests: {
    id: number;
    title: string;
    /** Election slug. */
    election: string;
    election_date: DateString;
    race_type: RaceType;
    stage: 'general' | 'primary' | 'runoff';
    seats_up: number;
    result_status: ResultStatus | null;
    seat_change: SeatChange | null;
  }[];
}

// ------------------------------------------------------------------ stream

/**
 * One endorsement change, from the stream, polling, or a postback. Use `id`
 * to drop repeats: it is unique and increases.
 */
export interface EndorsementEvent {
  /** The change's id: increasing and unique. */
  id: string;
  type: EventType;
  /** When the change was made. */
  occurred_at: DateTimeString;
  endorsement: {
    id: number;
    rank: number | null;
    statement: string | null;
    source_url: string | null;
    published_on: DateString | null;
    added_by: AddedBy;
  };
  /** For `endorsement.updated`: the fields that changed. Empty for other events. */
  changed: HistoryField[];
  /** For `endorsement.updated`: the values before the change; null for other events. */
  previous: {
    choice_id: number;
    rank: number | null;
    statement: string | null;
    source_url: string | null;
    published_on: DateString | null;
  } | null;
  endorser: {
    id: number;
    slug: string | null;
    name: string | null;
    category: Category | null;
    /** Home state, or null for national. */
    state: StateCode | null;
  };
  contest: {
    id: number;
    title: string | null;
    short_title: string | null;
    kind: ContestKind | null;
    vote_method: VoteMethod | null;
    votes_allowed: number | null;
    ranks_allowed: number | null;
    measure_code: string | null;
    district: { id: number; name: string; level: Level; ocd_id: string | null; state: StateCode | null } | null;
  };
  election: { id: number; slug: string; name: string; date: DateString; state: StateCode | null; type: ElectionType } | null;
  choice: {
    id: number;
    label: string | null;
    measure_answer: MeasureAnswer | null;
    candidate: { id: number; full_name: string } | null;
    party: { slug: string; name: string } | null;
    withdrawn: boolean | null;
    /** The candidate holds the seat now: true or false where known, null where not (and for a measure answer). */
    incumbent: boolean | null;
  };
}

/**
 * Which endorsements a stream, poll or subscription covers. Fields combine
 * with AND, values within a field with OR, and a missing field matches
 * everything. Each field takes at most 500 values.
 */
export interface Filter {
  /** Endorser category slugs ({@link EndorserCategoriesResource.list}). */
  categories?: string[];
  /** Endorser slugs. */
  endorsers?: string[];
  /** Endorsers' home states (USPS codes), or `"national"`. */
  endorser_states?: string[];
  /** States the contests are voted in. */
  states?: StateCode[];
  /** Election slugs. */
  elections?: string[];
  contest_kinds?: ContestKind[];
  levels?: Level[];
  /** Kinds of change. */
  types?: ChangeType[];
}

/** A saved filter, from {@link SubscriptionsResource}. */
export interface Subscription {
  id: number;
  /** Name, unique in your account. */
  name: string;
  filter: Filter;
  created_at: DateTimeString;
  updated_at: DateTimeString;
}

/** What to send when creating or replacing a {@link Subscription}. */
export interface SubscriptionInput {
  /** 1–100 letters, digits, spaces, dots, dashes or underscores. */
  name: string;
  /** Leave out to match every endorsement your account can see. */
  filter?: Filter;
}

/** A batch of changes POSTed to your endpoint (a postback). */
export interface Postback {
  /** Increases with each delivery to your endpoint. */
  delivery_id: number;
  sent_at: DateTimeString;
  changes: EndorsementEvent[];
}

// --------------------------------------------------------------- parameters

/**
 * Which fields of each record to return (`fields=`): field paths, as one
 * comma-separated string or a list. A dot reaches into a nested object or
 * into every item of a list (`choices.label`); parentheses group several
 * under one (`choices(label,party)`). A field named alone comes back whole.
 * See https://api.ballotdata.ai/docs/fields.
 *
 * @example 'id,title,choices(label,party)'
 * @example ['id', 'title', 'choices.label']
 */
export type Fields = string | readonly string[];

/**
 * `fields` on every read. The response holds only the fields named; the
 * result is still typed as the whole record, so treat fields you didn't ask
 * for as missing. Paging (`next_cursor`) is unaffected. An unknown field is a
 * `BadRequestError` (`invalid_parameter`) listing the fields there.
 * With CSV (`client.csv`), it picks the columns copied from those fields;
 * on `client.elections.export(slug, { format: 'csv' })` it names the CSV's
 * columns.
 */
export interface FieldsParams {
  /** Only these fields of each record. See {@link Fields}. Default: every field. */
  fields?: Fields;
}

/** `lang` on endpoints that return ballot text. */
export interface LangParams extends FieldsParams {
  /** `es` for Spanish ballot text where the state publishes it. Default `en`. */
  lang?: Lang;
}

/** Parameters for {@link CandidatesResource.get} and {@link EndorsersResource.get}. */
export interface DetailWithSpendingParams extends LangParams {
  /** FEC cycles, by their last year (such as 2024), that `outside_spending` shows. Default: every cycle. */
  outside_spending_cycles?: number | readonly number[];
}

/** Paging on list endpoints. */
export interface PageParams extends FieldsParams {
  /** Results per page. The maximum differs by endpoint. */
  limit?: number;
  /** The `next_cursor` from the previous page. */
  cursor?: string;
}

/** Parameters for {@link ElectionsResource.list}. */
export interface ListElectionsParams extends LangParams, PageParams {
  states?: ListParam<StateCode>;
  types?: ListParam<ElectionType>;
  /** Only elections from yesterday on. */
  upcoming?: boolean;
  /** Elections on or after this date. */
  from?: DateString;
  /** Elections on or before this date. */
  to?: DateString;
  /**
   * Search words (up to 200 characters): every word must start a word of the
   * election's name, slug, state name or code, date, month name, year or type,
   * such as `'georgia 2024 general'`. A number must match a whole word.
   */
  q?: string;
}

/** Kinds of record {@link BallotData.search} looks in. `candidate` covers people and candidate records. */
export type SearchType = 'election' | 'contest' | 'candidate' | 'endorser' | 'office';

/** What a {@link SearchMatch} is. */
export type SearchResultType = 'election' | 'contest' | 'person' | 'candidate' | 'endorser' | 'office';

/** Parameters for {@link BallotData.search}. */
export interface SearchParams extends FieldsParams {
  /** Search words or a slug, up to 200 characters. Up to 8 words count. */
  q: string;
  /** Only these kinds. All of them by default. */
  types?: ListParam<SearchType>;
  /** Only records in these states. Leaves out national endorsers and the nationwide election names. */
  states?: ListParam<StateCode>;
  /** Matches to return, 1–100. Default 20. */
  limit?: number;
}

/** One record `GET /v1/search` found. */
export interface SearchMatch {
  /**
   * `election` (slug and id, or slug only for a nationwide date and type such
   * as `2026-11-03-general`), `contest` (id), `person` (slug, with
   * `candidate_ids`), `candidate` (a candidate record not linked to a person;
   * id), `endorser` (slug) or `office` (slug).
   */
  type: SearchResultType;
  slug: string | null;
  id: number | null;
  /** Its name. */
  label: string;
  /** A few words to tell matches apart: state and date, district and election, category, seat. */
  detail: string | null;
  state: StateCode | null;
  /** The election date: the election's, the contest's, or a person's latest. */
  date: DateString | null;
  /** The API path that gets it (for an election, its contests). */
  path: string;
  /** A person's candidate records. Only on `type: 'person'`. */
  candidate_ids?: number[];
  /** 0 the slug or whole name, 1 the name starts with the words, 2 every word starts a word of the name, 3 matched elsewhere. */
  match: number;
}

/** Parameters for {@link CoverageResource.list}. */
/** A breakdown of field coverage (GET /v1/coverage/fields). */
export type CoverageDimension = 'year' | 'level' | 'state' | 'party' | 'source' | 'category';

/** The data dictionaries with field coverage. */
export type CoverageRecord =
  | 'election' | 'contest' | 'district' | 'district-partisanship' | 'district-demographics' | 'result' | 'turnout'
  | 'choice' | 'candidate' | 'candidate-background' | 'ideology-score' | 'issue-position'
  | 'endorsement' | 'endorser' | 'endorser-facts' | 'officeholder';

/** Coverage of one field for one value of a breakdown. */
export interface CoverageCount {
  /** A year, level, state code, party group, source or endorser category. */
  value: string;
  /** Records (or list entries) with this value that have the field's parent. */
  records: number;
  /** Of those, how many hold a value in the field. */
  filled: number;
  /** filled ÷ records, 0 to 1. */
  share: number;
}

/**
 * How often one field is filled, overall and by election year, level, state,
 * party, source and endorser category (`GET /v1/coverage/fields`).
 */
export interface FieldCoverage {
  /** The data dictionary the field is in. */
  dictionary: CoverageRecord;
  /** The field's path in that dictionary: `details.all_mail`, `other_candidates[].name`. */
  field: string;
  /** The kind of record measured: election, contest, choice, candidate, endorsement, endorser or officeholder. */
  source: string;
  /** What is counted, in words: contests, ballot choices… */
  unit: string;
  records: number;
  filled: number;
  share: number;
  /** Filled for under 90% of records, or not at all for some year, level, state or party. */
  partial: boolean;
  by: Partial<Record<CoverageDimension, CoverageCount[]>>;
  measured_at: string;
}

export interface CoverageParams extends FieldsParams {
  /** Count only upcoming elections. Default true. */
  upcoming?: boolean;
}

/** Parameters for {@link CoverageResource.fields}. */
export interface FieldCoverageParams extends FieldsParams {
  /** Only fields of these data dictionaries. All of them by default. */
  records?: ListParam<CoverageRecord>;
  /** Only these breakdowns in `by`. All that apply by default. */
  by?: ListParam<CoverageDimension>;
  /** true: only partial fields; false: only the others. */
  partial?: boolean;
}

/** The order of `client.contests.list()`: `id` (by contest id, the default) or `newest` (newest election first, then by contest id). */
export type ContestSort = 'id' | 'newest';

/** Parameters for {@link ContestsResource.list}. Limit 1–200, default 50. */
export interface ListContestsParams extends LangParams, PageParams {
  elections?: ListParam;
  states?: ListParam<StateCode>;
  levels?: ListParam<Level>;
  contest_kinds?: ListParam<ContestKind>;
  /** OCD division ids of the districts. */
  districts?: ListParam;
  /** Only contests for these offices. */
  offices?: ListParam<ContestOfficeType>;
  /** Only measures on any of these topics. */
  topics?: ListParam<MeasureTopicSlug>;
  /**
   * Search words, up to 200 characters: every word must start a word of the
   * contest's title or short title, measure code, district, state, election
   * name, election year, office type or a candidate's name on the ballot.
   * Needs no election, so it searches every election the account can read.
   */
  q?: string;
  /** Only contests with a candidate whose name has every one of these words. */
  candidate?: string;
  /** Only contests in elections on or after this date. */
  from?: DateString;
  /** Only contests in elections on or before this date. */
  to?: DateString;
  /**
   * The order: `id` (by contest id, the default) or `newest` (newest election
   * first). A cursor works only with the sort it came from.
   *
   * Every value and its meaning: https://api.ballotdata.ai/docs/values#contest-sort
   */
  sort?: ContestSort;
  /** Only elections from yesterday on. */
  upcoming?: boolean;
  /** true: only contests with a result; false: only those without one yet. */
  has_result?: boolean;
  /** true: only contests printed on the ballot; false: only races left off it. Leave out for both. */
  on_ballot?: boolean;
  /** Only contests whose result has one of these statuses. */
  result_statuses?: ListParam<ResultStatus>;
}

/** Parameters for {@link ContestsResource.get}: which endorsers' positions to include. */
/** Arguments for {@link EndorsementsResource.get}. */
export type GetEndorsementParams = LangParams;

export interface GetContestParams extends LangParams {
  /** Only endorsers in these categories. */
  categories?: ListParam;
  /** Only these endorsers (slugs). */
  endorsers?: ListParam;
  /** Only endorsers based in these states, or `national`. */
  endorser_states?: ListParam;
}

/** Parameters for {@link EndorsersResource.list}. Limit 1–500, default 100. */
export interface ListEndorsersParams extends LangParams, PageParams {
  categories?: ListParam;
  /** Home states (USPS codes), or `national`. */
  states?: ListParam;
  /** Only endorsers with endorsements in these elections. */
  elections?: ListParam;
  /** Name contains (case-insensitive, up to 100 characters). */
  q?: string;
  /** Only endorsers with at least this many contests (`endorsement_count`). Pass 5 to match endorsedby.org's default list. */
  min_endorsements?: number;
}

/** Parameters for {@link EndorsersResource.record}. */
export interface EndorserRecordParams extends LangParams {
  elections?: ListParam;
  /** States the contests are voted in. */
  states?: ListParam<StateCode>;
  contest_kinds?: ListParam<ContestKind>;
  /** Election stages: `primary`, `general` or `runoff`. */
  stages?: ListParam<EndorsementStage>;
}

/** Parameters for {@link EndorsersResource.agreement}. */
export interface EndorserAgreementParams extends EndorserRecordParams {
  /** Compare with only these endorsers (slugs). */
  with?: ListParam;
  /** Compare with only endorsers in these categories. */
  categories?: ListParam;
  /** Leave out endorsers with fewer contests in common than this. Default 3. */
  min_shared?: number;
  /** How many endorsers to compare with, 1–100. Default 25. */
  limit?: number;
}

/** Parameters for {@link EndorsementsResource.list}. Limit 1–500, default 100. */
export interface ListEndorsementsParams extends LangParams, PageParams {
  categories?: ListParam;
  endorsers?: ListParam;
  /** Endorsers' home states, or `national`. */
  endorser_states?: ListParam;
  elections?: ListParam;
  /** States the contests are voted in. */
  states?: ListParam<StateCode>;
  contest_kinds?: ListParam<ContestKind>;
  levels?: ListParam<Level>;
  /** Only this contest. */
  contest?: number;
  /** Only endorsements added or changed at or after this time (ISO 8601, or a Date). */
  changed_since?: string | Date;
  /** Only elections from yesterday on. */
  upcoming?: boolean;
}

/** Parameters for {@link ChangesResource.list}. Limit 1–1000, default 100. */
export interface ListChangesParams extends PageParams {
  /** Changes at or after this time (ISO 8601, or a Date). Required unless you pass a cursor. */
  since?: string | Date;
  categories?: ListParam;
  endorsers?: ListParam;
  elections?: ListParam;
  /** States the contests are voted in. */
  states?: ListParam<StateCode>;
}

/** Parameters for {@link CandidatesResource.list}. Limit 1–500, default 100. */
export interface ListCandidatesParams extends LangParams, PageParams {
  /** Name contains (case-insensitive, up to 100 characters). */
  q?: string;
  /** States the contests are voted in. */
  states?: ListParam<StateCode>;
  elections?: ListParam;
  /** true: only incumbents; false: only candidates known not to hold the seat. */
  incumbent?: boolean;
  /** Only elections from yesterday on. */
  upcoming?: boolean;
  /** A person's slug ({@link Person}): every candidate record for that person (API 1.14.0). */
  person?: string;
}

/** Parameters for {@link CommitteeContributionsResource.list}. */
export interface ListCommitteeContributionsParams extends PageParams {
  /** Candidate ids. */
  candidates?: number | readonly number[];
  /** FEC committee ids of the givers (C########). */
  committees?: ListParam;
  /** Endorser slugs: contributions from their committees (their own, and PACs they sponsor). */
  endorsers?: ListParam;
  types?: ListParam<ContributionType>;
  /** FEC cycles, by their last year. */
  cycles?: number | readonly number[];
  /** States the candidates' contests are voted in. */
  states?: ListParam<StateCode>;
  /** Only contributions of at least this many dollars. */
  min_amount?: number;
}

/** Parameters for {@link IssuePositionsResource.list}. */
export interface ListIssuePositionsParams extends PageParams {
  /** Issue slugs (from {@link IssuesResource.list}). */
  issues?: ListParam;
  stances?: ListParam<IssueStance>;
  /** Candidate ids. */
  candidates?: number | readonly number[];
  /** Contest ids: positions of the candidates on these contests. */
  contests?: number | readonly number[];
  elections?: ListParam;
  /** States the contests are voted in. */
  states?: ListParam<StateCode>;
}

/** Parameters for {@link ElectionsResource.export}. */
export interface ExportElectionParams extends LangParams {
  /** `json` (the default) or `csv`. */
  format?: 'json' | 'csv';
}

/** Parameters for {@link OfficeholdersResource.list}. Limit 1–500, default 100. */
export interface ListOfficeholdersParams extends LangParams, PageParams {
  states?: ListParam<StateCode>;
  offices?: ListParam<Office>;
  levels?: ListParam<'federal' | 'state' | 'city'>;
  /** OCD division ids of the seats. */
  districts?: ListParam;
  /** Name contains. */
  q?: string;
}

export interface ListOfficesParams extends PageParams {
  states?: ListParam<StateCode>;
  levels?: ListParam<OfficeRecordLevel>;
  office_types?: ListParam<ContestOfficeType>;
  /** OCD division ids: seats elected on any of them, under any plan. */
  districts?: ListParam;
  /** Name contains. */
  q?: string;
}

export interface ListOfficeTermsParams extends PageParams {
  states?: ListParam<StateCode>;
  levels?: ListParam<OfficeRecordLevel>;
  office_types?: ListParam<ContestOfficeType>;
  /** Office slugs. */
  offices?: ListParam;
  /** Only terms in office on this day. */
  on?: DateString;
  /** Only terms that ended on or after this day, or are still going. */
  since?: DateString;
  /** One person's terms, by `person_key`. */
  person?: string;
  hows?: ListParam<TermHow>;
  /** Holder's name contains. */
  q?: string;
}

/**
 * Which changes to read from the stream or `/v1/events`, and where to start.
 * Give either `subscription` or filter fields, not both.
 */
export interface StreamParams {
  /** A saved subscription's id or name, instead of filter fields. */
  subscription?: string | number;
  categories?: ListParam;
  endorsers?: ListParam;
  endorser_states?: ListParam;
  states?: ListParam<StateCode>;
  elections?: ListParam;
  contest_kinds?: ListParam<ContestKind>;
  levels?: ListParam<Level>;
  types?: ListParam<ChangeType>;
  /** Resume after this position: a `next_cursor` or an event's `cursor`. */
  cursor?: string;
  /** Where to start without a cursor. Default `latest`. */
  from?: 'latest' | 'earliest';
  /** Start at changes from this time, within the stream's retention. */
  since?: DateTimeString | Date;
}

/** Parameters for {@link EventsResource.list}. */
export interface ListEventsParams extends StreamParams, FieldsParams {
  /** Events per page, 1–1000. Default 100. */
  limit?: number;
  /** Seconds (0–25) to hold the request open until a matching change arrives. Default 0. */
  wait?: number;
}

/** A page of changes from `/v1/events`. */
export interface EventsPage {
  /** Changes, oldest first. */
  data: EndorsementEvent[];
  /** Send as `cursor` next time. */
  next_cursor: string;
  /** More are waiting: call again now. */
  has_more: boolean;
}

// ------------------------------------------------------------ response meta

/** Rate-limit headers from the last response. Values are null when the API didn't send them. */
export interface RateLimit {
  /** Requests allowed per minute on your plan. */
  limit: number | null;
  /** Requests left this minute. */
  remaining: number | null;
  /** Seconds until the minute resets. */
  reset: number | null;
  /** Requests allowed per UTC day, on plans with a daily cap. */
  dailyLimit: number | null;
  /** Requests left today. */
  dailyRemaining: number | null;
}

/** Facts about one HTTP response, passed to the `onResponse` option and kept on `client.lastResponse`. */
export interface ResponseInfo {
  method: string;
  url: string;
  status: number;
  /** The X-Request-Id header. Quote it when you write to BallotData. */
  requestId: string | null;
  rateLimit: RateLimit;
}

// --------------------------------------------------------------- candidates

/** A contest a candidate is on. */
export interface CandidateContest {
  contest: {
    id: number;
    title: string;
    kind: ContestKind;
    vote_method: VoteMethod;
    votes_allowed: number | null;
    ranks_allowed: number | null;
    office: ContestOffice | null;
    race_type: RaceType | null;
  };
  district: { id: number; ocd_id: string | null; name: string; level: Level; state: StateCode | null };
  election: { id: number; slug: string; name: string; date: DateString };
  choice: {
    id: number;
    label: string;
    ballot_designation: string | null;
    withdrawn: boolean;
    /** on_ballot, withdrew_still_on_ballot, advanced, won or lost (API 1.14.0). */
    status: ChoiceStatus;
    party: Party | null;
    party_label: string | null;
    /** Fusion: every party line they're printed on, with votes per line where split (API 1.14.0). */
    party_lines: PartyLine[];
    /** The candidate's votes and whether they won, once the contest has a result. */
    result: ChoiceResult | null;
  };
  /** The contest's result, once a source has one. */
  result: ContestResultBrief | null;
  /** Endorsers who endorsed this candidate in this contest. */
  endorsement_count: number;
}

/** A candidate, from {@link CandidatesResource.list}. */
export interface CandidateSummary {
  id: number;
  full_name: string;
  name: NameParts;
  website_url: string | null;
  photo_url: string | null;
  /** Holds the seat now: true or false where known, null where not yet. */
  incumbent: boolean | null;
  ids: CandidateIds;
  contact: Contact;
  /** Prior elected office, gender and military service, with sources (API 1.8.0). */
  background: CandidateBackground;
  /** Published ideology scores (API 1.8.0). */
  ideology: CandidateIdeology;
  /** The person across elections: other records, other names, party switches (API 1.14.0). */
  person: Person | null;
  /** The contests they're on that you can read, newest election first. */
  contests: CandidateContest[];
}

/** One endorsement a candidate received. */
export interface CandidateEndorsement {
  endorsement_id: number;
  endorser: EndorserRef;
  rank: number | null;
  statement: string | null;
  source_url: string | null;
  published_on: DateString | null;
  /** The earliest date it can be shown to have been public; null where undated (API 1.8.0). */
  first_seen_on: DateString | null;
  /** Where first_seen_on came from. */
  date_source: DateSource | null;
  added_by: AddedBy;
  stage: EndorsementStage;
}

/** A candidate with every endorsement they received, from {@link CandidatesResource.get}. */
export interface CandidateDetail extends Omit<CandidateSummary, 'contests'> {
  contests: (CandidateContest & { endorsements: CandidateEndorsement[]; rescinded_endorsements: RescindedEndorsement[] })[];
  /** Races they were in without being printed (declared, withdrew before printing, disqualified, write-in) (API 1.14.0). */
  other_candidacies: { contest: { id: number; title: string }; election: { slug: string; date: DateString }; candidacy: Candidacy }[];
  /** FEC campaign finance totals, newest cycle first; empty without an FEC id. */
  finance: Finance[];
  /** Their FEC committees: principal campaign committee first, then other authorized and joint fundraising committees and leadership PACs they sponsor (API 1.18.0). */
  fec_committees: CandidateCommittee[];
  /** Outside spending for and against them, newest cycle first: FEC independent expenditures and communication costs. Not endorsements (API 1.23.0). */
  outside_spending: CandidateOutsideSpending[];
  /** What PACs, parties and other committees gave them, per FEC cycle, newest first; empty without an FEC id (API 1.23.0). */
  contributions_from_committees: CommitteeContributionsReceived[];
  /** What their principal campaign committee spent money on, by category, newest cycle first; empty without an FEC id or itemized spending (API 1.20.0). */
  spending: Spending[];
  /** Where they stand on common issues, in issue order. Empty where there are none yet. */
  issue_positions: IssuePosition[];
}

// ----------------------------------------------------------- issue positions

/** A policy issue, from {@link IssuesResource.list}. */
export interface Issue {
  slug: string;
  /** Short name: "Abortion". */
  name: string;
  /** The yes/no question a position's `stance` answers. */
  question: string;
  description: string;
}

/**
 * The answer to an issue’s yes/no question; null for a stated position that doesn’t answer it either way.
 *
 * - `supports`: Yes to the issue’s question.
 * - `opposes`: No to the issue’s question.
 * - `mixed`: Yes to part of it, or yes with limits the summary spells out.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#stance
 */
export type IssueStance = 'supports' | 'opposes' | 'mixed';

/**
 * What kind of source a position was taken from.
 *
 * - `candidate_website`: The candidate’s own campaign site.
 * - `voting_record`: An official roll-call vote record (Congress’s or a legislature’s).
 * - `official_statement`: An official statement: a press release or a statement from their office.
 * - `questionnaire`: A published candidate questionnaire.
 * - `debate`: A debate.
 * - `news`: News reporting quoting or describing the candidate.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#issue-source-kind
 */
export type IssuePositionSourceKind =
  | 'candidate_website'
  | 'voting_record'
  | 'official_statement'
  | 'questionnaire'
  | 'debate'
  | 'news';

/** A link a position was taken from. */
export interface IssuePositionSource {
  url: string;
  kind: IssuePositionSourceKind;
  /** "U.S. Senate", "The Atlanta Journal-Constitution". */
  publisher: string;
  title: string | null;
  published_on: DateString | null;
}

/**
 * Where a candidate stands on one issue, as they stated it or as their votes
 * in Congress show it. Never inferred from party or endorsements.
 */
export interface IssuePosition {
  id: number;
  issue: { slug: string; name: string };
  stance: IssueStance | null;
  /** Where they stand, in neutral words. */
  summary: string;
  /** Their own words, verbatim, where a source has them. */
  quote: string | null;
  /** When the sources were last read. */
  checked_on: DateString;
  /** At least one. */
  sources: IssuePositionSource[];
}

/** A position from {@link IssuePositionsResource.list}, with its candidate and their contests. */
export interface IssuePositionItem extends IssuePosition {
  candidate: { id: number; full_name: string };
  /** The candidate's contests you can read (and that match the filters), newest election first. */
  contests: { id: number; title: string; election: { slug: string; date: DateString }; state: StateCode | null }[];
}

// ------------------------------------------------------------------ exports

/** A contest in an {@link ElectionExport}: its election is given once at the top. */
export type ExportContest = Omit<ContestBase, 'election'> & { choices: Choice[]; other_candidates: Candidacy[]; endorsements: Position[] };

/** A whole election, from {@link ElectionsResource.export}. */
export interface ElectionExport {
  election: Election;
  /** Every contest you can read, in ballot order: races from federal down, then measures. */
  contests: ExportContest[];
}

// ---------------------------------------------------------------- ballot lookup (API 1.10.0)

/** What `client.ballot.lookup()` looks up: an address, or a point. */
export interface BallotLookupInput {
  /** A street address with a house number, on one line, with the city and state or ZIP code. */
  address?: string;
  /** Latitude, with `longitude`, instead of an address. */
  latitude?: number;
  longitude?: number;
  /** Only these elections (slugs). Leave out for every election from 60 days ago on. */
  elections?: string[];
  /** In a partisan primary, only this party's contests (and the nonpartisan ones). */
  party?: string;
  /** true: only contests printed on the ballot (what the voter sees); false: only races left off it. Leave out for both. */
  on_ballot?: boolean;
  lang?: Lang;
}

/** A district the address is in, on today's lines. */
export interface BallotDistrict {
  /** District id: a contest's `district_id`. */
  id: number;
  ocd_id: string | null;
  name: string;
  level: Level;
  /** statewide, congressional, state_upper, state_lower, county, council, school, … */
  type: string;
  state: StateCode | null;
}

/** A line on the ballot, in brief. */
export interface BallotChoice {
  /** The `choice_id` endorsements refer to. */
  id: number;
  /** As printed. */
  label: string;
  measure_answer: MeasureAnswer | null;
  /** The party as printed beside the name; null where none is printed. */
  party: string | null;
  ballot_designation: string | null;
  /** Holds the seat now: true or false where known, null where not (and for a measure answer). */
  incumbent: boolean | null;
  withdrawn: boolean;
  /** `client.candidates.get(id)`; null for a measure answer. */
  candidate_id: number | null;
  /** Endorsers who endorsed this choice. */
  endorsement_count: number;
  /** true for a winner, false for a loser, null with no result yet or none stated. */
  winner: boolean | null;
}

/** A contest on the ballot, in brief: `client.contests.get(id)` has it in full. */
export interface BallotContest {
  id: number;
  /** As printed. */
  title: string;
  short_title: string | null;
  kind: ContestKind;
  vote_method: VoteMethod;
  votes_allowed: number | null;
  ranks_allowed: number | null;
  measure_code: string | null;
  office: ContestOffice | null;
  race_type: RaceType | null;
  partisan: boolean | null;
  /** For a party primary, the party. */
  party: Party | null;
  unopposed: boolean;
  /**
   * Printed on the ballot. false for a race the state or county left off (usually unopposed, the
   * candidates declared elected); `off_ballot_reason` says why.
   */
  on_ballot: boolean;
  /** Why the contest is not on the ballot; null when `on_ballot` is true. */
  off_ballot_reason: OffBallotReason | null;
  /** One of the lookup's `districts[].id`. */
  district_id: number;
  /** Endorsers who took a position in this contest. */
  endorsement_count: number;
  result_status: ResultStatus | null;
  /** In ballot order. */
  choices: BallotChoice[];
}

/** One election on the ballot at the address. */
export interface BallotElection {
  election: Election;
  /** In ballot order: federal, state, then local offices, then measures. */
  contests: BallotContest[];
  /** Contests in a state or election the account hasn't bought: counted, not shown. */
  contests_outside_purchase: number;
}

/** The ballot at an address, from `client.ballot.lookup()`. */
export interface BallotLookup {
  state: StateCode | null;
  /** The address as the Census Bureau matched it; null for a point. */
  matched_address: string | null;
  districts: BallotDistrict[];
  /** Earliest first; empty when there are no contests at the address. */
  elections: BallotElection[];
}

// ------------------------------------------------------------------ results
// API 1.10.0: who won, by how much, and whether the seat changed hands.

/**
 * The stage of an election: general (including specials), primary or runoff.
 *
 * Every value and its meaning: https://api.ballotdata.ai/docs/values#election-stage
 */
export type ElectionStage = 'general' | 'primary' | 'runoff';

/** How {@link SeatChangesResource.get} splits its counts. */
export type SeatChangeGroup = 'state' | 'office_type' | 'election' | 'stage';

/** One choice's line in a {@link Result}. */
export interface ResultChoice {
  choice_id: number;
  /** As printed: a candidate's name, or Yes or No. */
  label: string;
  measure_answer: 'yes' | 'no' | null;
  candidate_id: number | null;
  /** The party the choice ran under, as printed. */
  party: string | null;
  /** null only on a party-reported result. */
  votes: number | null;
  /** 0–100. */
  vote_pct: number | null;
  /** null when not decided or not stated. */
  winner: boolean | null;
}

/** The deciding margin: between the last winning place and the next. */
export interface ResultMargin {
  votes: number;
  pct_points: number;
  /** The choice in the last winning place. */
  ahead: string;
  /** The choice in the next place. */
  behind: string;
  /** How many places win: the choices marked winner, else the votes allowed. */
  winning_places: number;
}

/** One contest's result in brief, from {@link ResultsResource.list}. */
export interface Result {
  contest_id: number;
  title: string;
  kind: ContestKind;
  vote_method: VoteMethod;
  votes_allowed: number | null;
  ranks_allowed: number | null;
  measure_code: string | null;
  office: ContestOffice | null;
  seat: ContestSeat | null;
  race_type: RaceType | null;
  partisan: boolean | null;
  unopposed: boolean;
  /**
   * Printed on the ballot. false for a race the state or county left off (usually unopposed, the
   * candidates declared elected); `off_ballot_reason` says why.
   */
  on_ballot: boolean;
  /** Why the contest is not on the ballot; null when `on_ballot` is true. */
  off_ballot_reason: OffBallotReason | null;
  district: { id: number; ocd_id: string | null; name: string; level: Level; type: string; state: StateCode | null };
  election: { slug: string; name: string; date: DateString; type: ElectionType; stage: ElectionStage };
  status: ResultStatus;
  source_kind: ResultSourceKind;
  party_reported: boolean;
  /** The source names at least one winner. */
  decided: boolean;
  total_votes: number | null;
  precincts_reporting: number | null;
  precincts_total: number | null;
  /** The choices marked winner, most votes first. */
  winners: ResultChoice[];
  /** null without votes for both places. While unofficial, the current lead. */
  margin: ResultMargin | null;
  /** Every choice with a result line, most votes first. */
  choices: ResultChoice[];
  source: { name: string; url: string; contest_name: string | null; updated_at: DateTimeString | null };
  official_url: string | null;
  seat_change: SeatChange | null;
  fetched_at: DateTimeString;
}

/** One party's seats in a {@link SeatChangeCounts}. */
export interface SeatChangeParty {
  party: string;
  slug: string;
  held_going_in: number;
  won: number;
  /** Flipped contests won without holding a seat up going in. */
  gained: number;
  /** Flipped contests held going in and won no seat in. */
  lost: number;
  net: number;
}

/** Seat outcomes counted over a set of decided contests. Counts are contests, not seats. */
export interface SeatChangeCounts {
  contests: number;
  partisan: number;
  flipped: number;
  flip_unknown: number;
  outcomes: Partial<Record<SeatOutcome, number>>;
  parties: SeatChangeParty[];
}

/** {@link SeatChangesResource.get}'s answer. */
export interface SeatChangeSummary {
  group_by: SeatChangeGroup | null;
  totals: SeatChangeCounts;
  /** null without `group_by`. */
  groups: (SeatChangeCounts & { group: string | null })[] | null;
}

/** Filters shared by {@link ResultsResource.list} and {@link SeatChangesResource.get}. */
export interface ResultFilterParams extends FieldsParams {
  elections?: ListParam;
  /** Election years, e.g. 2024. */
  years?: number | string | readonly (number | string)[];
  stages?: ListParam<ElectionStage>;
  states?: ListParam<StateCode>;
  levels?: ListParam<Level>;
  contest_kinds?: ListParam<ContestKind>;
  districts?: ListParam;
  /** Office types. */
  offices?: ListParam<ContestOfficeType>;
  /** Office slugs. */
  seats?: ListParam;
  result_statuses?: ListParam<ResultStatus>;
  source_kinds?: ListParam<ResultSourceKind>;
  /** true: only seats that changed party; false: only partisan seats that didn't. */
  flipped?: boolean;
  seat_outcomes?: ListParam<SeatOutcome>;
  /** Party slugs: seats that flipped to any of them. */
  flipped_to?: ListParam;
  /** Party slugs: seats that flipped away from any of them. */
  flipped_from?: ListParam;
  /** Contest title contains. */
  q?: string;
}

/** Parameters for {@link ResultsResource.list}. Limit 1–200, default 50. */
export interface ListResultsParams extends ResultFilterParams, LangParams, PageParams {
  /** true: only results naming a winner; false: only those that don't yet. */
  decided?: boolean;
  /** Only results decided by at most this many percentage points. */
  max_margin_pct?: number;
}

/** Parameters for {@link SeatChangesResource.get}. */
export interface SeatChangesParams extends ResultFilterParams {
  group_by?: SeatChangeGroup;
}
