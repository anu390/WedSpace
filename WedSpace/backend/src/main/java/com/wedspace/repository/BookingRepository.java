package com.wedspace.repository;

import com.wedspace.model.Booking;
import com.wedspace.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDateTime;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByStatusAndHoldExpiryTimeBefore(Booking.BookingStatus status, LocalDateTime now);
    long countByUserAndStatus(User user, Booking.BookingStatus status);
}
