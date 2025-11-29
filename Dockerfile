FROM alpine:3.18
RUN apk add --no-cache socat
CMD socat TCP4-LISTEN:5432,fork TCP:db.rbsxkbeggpdrthtzqjbm.supabase.co:5432

