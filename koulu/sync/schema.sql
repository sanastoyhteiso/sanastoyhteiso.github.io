CREATE TABLE IF NOT EXISTS progress (
  uid TEXT, kind TEXT, word TEXT, val TEXT, stamp INTEGER,
  PRIMARY KEY(uid,kind,word)
) WITHOUT ROWID;
