package com.wedspace.repository;

import com.wedspace.model.Hall;
import com.wedspace.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface HallRepository extends JpaRepository<Hall, Long> {
       List<Hall> findByOwner(User owner);

       @Query("SELECT h FROM Hall h WHERE " +
                     "(:city IS NULL OR h.city = :city) AND " +
                     "(:state IS NULL OR h.state = :state) AND " +
                     "(:type IS NULL OR h.type = :type) AND " +
                     "(:maxPrice IS NULL OR h.basePrice <= :maxPrice)")
       List<Hall> searchHalls(@Param("city") String city,
                     @Param("state") String state,
                     @Param("type") Hall.HallType type,
                     @Param("maxPrice") Double maxPrice);
}
