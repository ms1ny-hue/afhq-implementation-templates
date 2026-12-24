WITH attendance_at_cutoff AS (
  SELECT member_id, COUNT(DISTINCT event_id) AS qualifying_events
  FROM attendance
  WHERE event_state = 'attended' AND occurred_at < :cutoff
  GROUP BY member_id
)
SELECT m.member_id, a.qualifying_events
FROM members AS m JOIN attendance_at_cutoff AS a ON a.member_id=m.member_id
WHERE m.contact_preference='opt_in' AND a.qualifying_events >= :minimum
ORDER BY m.member_id;
