package com.wedspace.service;

import com.wedspace.model.Booking;
import com.wedspace.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class BookingCleanupService {

    @Autowired
    private BookingRepository bookingRepository;

    // Run every 5 minutes to check for expired holds
    @Scheduled(fixedRate = 300000)
    public void releaseExpiredHolds() {
        LocalDateTime now = LocalDateTime.now();
        List<Booking> expiredBookings = bookingRepository.findByStatusAndHoldExpiryTimeBefore(
                Booking.BookingStatus.HOLD, now);
        
        for (Booking booking : expiredBookings) {
            booking.setStatus(Booking.BookingStatus.RELEASED);
        }
        bookingRepository.saveAll(expiredBookings);
    }
}
