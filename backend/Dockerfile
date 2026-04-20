# Stage 1: Build
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /app

# Copy csproj and restore dependencies (layer caching)
COPY "BakeryApi.csproj" .
RUN dotnet restore "BakeryApi.csproj"

# Copy everything else and build
COPY . .
RUN dotnet publish "BakeryApi.csproj" -c Release -o /app/publish /p:UseAppHost=false

# Stage 2: Runtime
# Using 'aspnet:10.0-distroless' or 'chiseled' for enhanced security
FROM mcr.microsoft.com/dotnet/aspnet:10.0-noble-chiseled AS final
WORKDIR /app
COPY --from=build /app/publish .

# Cloud Run listens on port 8080 by default
ENV ASPNETCORE_URLS=http://+:8080
EXPOSE 8080

ENTRYPOINT ["dotnet", "BakeryApi.dll"]