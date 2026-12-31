using Atelier.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace Atelier.Api.Data;

public class AtelierDbContext : DbContext
{
    public AtelierDbContext(DbContextOptions<AtelierDbContext> options) : base(options) { }

    public DbSet<ServiceEntity> Services => Set<ServiceEntity>();
    public DbSet<ClientEntity> Clients => Set<ClientEntity>();
    public DbSet<ClientNoteEntity> ClientNotes => Set<ClientNoteEntity>();
    public DbSet<BookingEntity> Bookings => Set<BookingEntity>();
    public DbSet<ReviewEntity> Reviews => Set<ReviewEntity>();
    public DbSet<AdminUserEntity> AdminUsers => Set<AdminUserEntity>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<ServiceEntity>(entity =>
        {
            entity.ToTable("Services");
            entity.HasKey(e => e.Id);
            entity.Property(e => e.DurationMinutes).HasDefaultValue(90);
            entity.HasIndex(e => e.DisplayOrder);
        });

        modelBuilder.Entity<ClientEntity>(entity =>
        {
            entity.ToTable("Clients");
            entity.HasKey(e => e.Id);
            entity.HasIndex(e => e.NormalizedPhone);
            entity.HasIndex(e => e.Email);
            entity.HasIndex(e => e.FullName);
        });

        modelBuilder.Entity<ClientNoteEntity>(entity =>
        {
            entity.ToTable("ClientNotes");
            entity.HasKey(e => e.Id);
            entity.HasIndex(e => new { e.ClientId, e.CreatedAtUtc });
            entity.HasOne(e => e.Client)
                .WithMany(c => c.Notes)
                .HasForeignKey(e => e.ClientId)
                .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<BookingEntity>(entity =>
        {
            entity.ToTable("Bookings");
            entity.HasKey(e => e.Id);
            entity.HasIndex(e => e.ReferenceCode).IsUnique();
            entity.HasIndex(e => new { e.Date, e.Status });
            entity.HasIndex(e => e.ClientId);
            entity.Property(e => e.Status).HasConversion<string>().HasMaxLength(20);
            entity.HasOne(e => e.Service)
                .WithMany(s => s.Bookings)
                .HasForeignKey(e => e.ServiceId)
                .OnDelete(DeleteBehavior.Restrict);
            entity.HasOne(e => e.Client)
                .WithMany(c => c.Bookings)
                .HasForeignKey(e => e.ClientId)
                .OnDelete(DeleteBehavior.SetNull);
        });

        modelBuilder.Entity<ReviewEntity>(entity =>
        {
            entity.ToTable("Reviews");
            entity.HasKey(e => e.Id);
            entity.HasIndex(e => e.CreatedAtUtc);
        });

        modelBuilder.Entity<AdminUserEntity>(entity =>
        {
            entity.ToTable("AdminUsers");
            entity.HasKey(e => e.Id);
            entity.HasIndex(e => e.Username).IsUnique();
        });
    }
}
