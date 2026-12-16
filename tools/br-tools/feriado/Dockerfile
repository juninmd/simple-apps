# Alpine: o CLI só usa a biblioteca padrão do Python, então não precisa de glibc.
FROM python:3.12-alpine

WORKDIR /app

COPY br_feriado_checker/ /app/br_feriado_checker/
COPY feriado_br/ /app/feriado_br/
COPY scripts/ /app/scripts/

ENV PYTHONPATH=/app \
    PYTHONDONTWRITEBYTECODE=1

# executa app sem privilegio (DS-0002)
RUN addgroup -g 10001 app && adduser -u 10001 -D -G app -s /bin/sh app
USER app

# Default entrypoint runs the CLI checker
ENTRYPOINT ["python3", "-m", "br_feriado_checker"]
CMD []
