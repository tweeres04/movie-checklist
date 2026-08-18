ssh server -T <<'EOL'
	cd movie-checklist && \
	git fetch && git reset --hard origin/main && \
	docker compose up --build -d
EOL
