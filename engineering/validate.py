import copy,json,re,sqlite3
from pathlib import Path
root=Path(__file__).parent
def get(name): return json.loads((root/name).read_text())
def require(condition,message):
    if not condition: raise ValueError(message)
def validate_tool(d):
    p,c,r,v,a=[d[k] for k in ("policy","trusted_context","request","tool_result","response")]
    require(c["role"]==p["principal_role"] and r["tool"]==p["allowed_tool"] and set(r["arguments"])=={"hold_id"},"wrong role or tool")
    hold=r["arguments"]["hold_id"]
    require(hold in c["allowed_hold_ids"],"hold not visible to member")
    require(set(v)==set(p["result_fields"]) and v["evidence_ref"]==hold and v["status"] in p["allowed_status"],"untrusted result")
    require(a=={"type":"answer",**v},"unsupported answer")
def validate_sql(d):
    require(d["dispatch"]=="disabled","dispatch not permitted")
    require(all(re.fullmatch(r"\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ",v) for v in [d["cutoff_utc"]]+[r[3] for r in d["attendance"]]),"timestamps must be UTC and fixed-width")
    with sqlite3.connect(":memory:") as db:
        db.executescript("CREATE TABLE members(member_id TEXT PRIMARY KEY, contact_preference TEXT); CREATE TABLE attendance(event_id TEXT PRIMARY KEY,member_id TEXT,event_state TEXT,occurred_at TEXT);")
        db.executemany("INSERT INTO members VALUES (?,?)",d["members"])
        db.executemany("INSERT INTO attendance VALUES (?,?,?,?)",d["attendance"])
        db.execute("PRAGMA query_only=ON")
        rows=db.execute((root/"review.sql").read_text(),{"cutoff":d["cutoff_utc"],"minimum":d["minimum_attended"]}).fetchall()
    require([list(x) for x in rows]==d["expected_review"],"candidate list disagrees with fixture")
def validate_app(d):
    state="draft"; accepted={}; outbox=[];results=[]
    for req,action,role,key in d["fixture"]:
        require(req==d["fixture"][0][0],"fixture covers exactly one request")
        signature=(req,action,role)
        if key in accepted:
            require(accepted[key]==signature,"idempotency key reused for different request")
            results.append("replayed")
            continue
        targets=[new for old,command,new,allowed in d["transitions"] if (old,command,allowed)==(state,action,role)]
        require(len(targets)<=1,"ambiguous transition")
        if not targets:
            results.append("denied");continue
        state=targets[0];accepted[key]=signature;outbox.append(key);results.append("applied")
    require({"state":state,"outbox":outbox,"results":results}==d["expected"],"state or event mismatch")
    require(d["release"]["default"] is False,"feature flag must default off")
def rejects(fn,arg):
    try: fn(arg)
    except ValueError: return
    raise AssertionError("negative fixture unexpectedly passed")
for validator,name in [(validate_tool,"tool-contract.json"),(validate_sql,"sql-review.json"),(validate_app,"app-handoff.json")]:
    data=get(name);validator(data);bad=copy.deepcopy(data)
    if name=="tool-contract.json": bad["request"]["arguments"]["hold_id"]="hold-99"
    elif name=="sql-review.json": bad["expected_review"].append(["m2",2])
    else: bad["fixture"][1][1]="accept"
    rejects(validator,bad)
    print("PASS",name,"positive and negative fixture")
