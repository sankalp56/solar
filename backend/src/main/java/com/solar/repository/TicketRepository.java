package com.solar.repository;

import com.solar.entity.Ticket;
import com.solar.entity.TicketStatus;
import com.solar.entity.TicketType;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface TicketRepository extends JpaRepository<Ticket, Long> {
    List<Ticket> findByPlantId(Long plantId);
    List<Ticket> findByAssignedTechnicianId(Long technicianId);
    List<Ticket> findByStatus(TicketStatus status);
    Optional<Ticket> findFirstByPanelIdAndTypeAndStatusNot(Long panelId, TicketType type, TicketStatus status);
}
