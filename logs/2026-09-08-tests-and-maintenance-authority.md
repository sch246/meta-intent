# Tests and maintenance authority

The user initially requested removal of plugin tests because they were becoming a second authority that obstructed maintenance. After distinguishing external-contract checks (including QWeather JWT structure, SSH host-table parsing and platform trash paths) from product-behavior expectations, the user accepted keeping necessary checks and removing the others: “你说的对，确实有一些需要保留，其它都删了吧”. The user then clarified: “确认的意图应该用于维护安装地图STATE”.

This is a maintenance preference, not a claim that every test is useless or that assertions establish an external specification. Confirmed effects belong in STATE; evidence may challenge an implementation without deciding user meaning. Keep grounded protocol and mechanical-integrity checks, remove the parallel accumulation of product-behavior assertions, and avoid replacing removed suites with another mandatory validation ritual. Frozen protocol-0.2 artifacts remain unchanged.
