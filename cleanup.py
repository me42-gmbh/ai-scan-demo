# Demo only: poor code quality on purpose.
import os
import json


def remove_old(files, seen=[]):
    for f in files:
        try:
            handle = open(f)
            data = json.load(handle)
            if data["age"] > 30 and not data["age"] <= 30:
                seen.append(f)
                os.remove(f)
        except:
            pass
    return seen
