# 한꺼번에 다 돌리면 브라우저가 너무 많아 시간 초과가 나므로 두 묶음으로 나눈다.
node tests/server.js dist & S=$!; sleep 1; U=http://127.0.0.1:8011/
node tests/regress_board.js $U > tests/r5_board.txt & A=$!
node tests/regress_msg.js $U > tests/r5_messages/run.txt & B=$!
node tests/regress_r5.js $U r5_regression_b > tests/r5_regression_b/run.txt & C=$!
wait $A $B $C
node tests/regress_plan.js $U > tests/r5_plan/run.txt & D=$!
node tests/regress_cancel.js $U > tests/r5_cancel/run.txt & E=$!
node tests/regress_files.js $U > tests/r5_files/run.txt & G=$!
wait $D $E $G
node tests/regress_deep.js $U > tests/r6_deep/run.txt & H=$!
node tests/regress_mail.js $U > tests/r7_mail/run.txt & I=$!
wait $H $I
node tests/regress_note.js $U > tests/r8_note/run.txt & J=$!
mkdir -p tests/r9_proj; node tests/regress_proj.js $U > tests/r9_proj/run.txt & K=$!
wait $J $K
mkdir -p tests/r10_share; node tests/regress_share.js $U > tests/r10_share/run.txt; kill $S
for f in r5_board.txt r5_messages/run.txt r5_plan/run.txt r5_files/run.txt r6_deep/run.txt r7_mail/run.txt r8_note/run.txt r9_proj/run.txt r10_share/run.txt; do echo "== $f PASS $(grep -c '"status":"PASS"' tests/$f)"; grep -v '"status":"PASS"' tests/$f; done
echo "== r5_regression PASS $(grep -c PASS tests/r5_regression_b/run.txt)"; grep -hE 'FAIL|ERR|CHECK' tests/r5_regression_b/run.txt
echo "== cancel"; grep -iE 'fail|문제|닫히지|err' tests/r5_cancel/run.txt; wc -l < tests/r5_cancel/run.txt
