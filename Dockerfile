# Build stage (repo-root Dockerfile for Google Cloud Run GitHub trigger)
FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src

COPY backend/Atelier.Api/Atelier.Api.csproj backend/Atelier.Api/
RUN dotnet restore backend/Atelier.Api/Atelier.Api.csproj

COPY backend/Atelier.Api/ backend/Atelier.Api/
RUN dotnet publish backend/Atelier.Api/Atelier.Api.csproj -c Release -o /app/publish --no-restore

# Runtime stage
FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS runtime
WORKDIR /app
COPY --from=build /app/publish .

ENV ASPNETCORE_URLS=http://+:8080
ENV ASPNETCORE_ENVIRONMENT=Production
EXPOSE 8080

ENTRYPOINT ["dotnet", "Atelier.Api.dll"]
