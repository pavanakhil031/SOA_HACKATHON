package com.fitness.subscription.service;

import java.time.LocalDate;
import java.util.Comparator;
import java.util.List;

import org.springframework.stereotype.Service;

import com.fitness.subscription.client.AttendanceClient;
import com.fitness.subscription.entity.Subscription;
import com.fitness.subscription.repository.SubscriptionRepository;

@Service
public class SubscriptionService {

    private final SubscriptionRepository subscriptionRepository;
    private final AttendanceClient attendanceClient;

    public SubscriptionService(
            SubscriptionRepository subscriptionRepository,
            AttendanceClient attendanceClient) {

        this.subscriptionRepository = subscriptionRepository;
        this.attendanceClient = attendanceClient;
    }

    public Subscription createSubscription(Subscription subscription) {

        return subscriptionRepository.save(subscription);
    }

    public List<Subscription> getAllSubscriptions() {
        return subscriptionRepository.findAll();
    }

    public Subscription getSubscriptionById(Long id) {
        return subscriptionRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Subscription not found with ID: " + id));
    }

    public Subscription updateSubscription(
            Long id,
            Subscription updatedSubscription) {

        Subscription existingSubscription = getSubscriptionById(id);

        existingSubscription.setMemberId(
                updatedSubscription.getMemberId());

        existingSubscription.setPlanType(
                updatedSubscription.getPlanType());

        existingSubscription.setStartDate(
                updatedSubscription.getStartDate());

        existingSubscription.setExpiryDate(
                updatedSubscription.getExpiryDate());

        return subscriptionRepository.save(existingSubscription);
    }

    public void deleteSubscription(Long id) {

        Subscription existingSubscription =
                getSubscriptionById(id);

        subscriptionRepository.delete(existingSubscription);
    }

    public Object getAttendanceForSubscription(Long attendanceId) {

        return attendanceClient.getAttendanceById(attendanceId);
    }

    public List<Subscription> getExpiringSoon() {
        LocalDate cutoff = LocalDate.now().minusDays(1);
        return subscriptionRepository.findAll().stream()
                .filter(s -> s.getExpiryDate() != null && !s.getExpiryDate().isBefore(cutoff))
                .sorted(Comparator.comparing(Subscription::getExpiryDate))
                .toList();
    }

    public List<Subscription> getSubscriptionsByMember(Long memberId) {
        return subscriptionRepository.findAll().stream()
                .filter(s -> memberId.equals(s.getMemberId()))
                .toList();
    }

    public Subscription renewSubscription(Long id) {
        Subscription sub = getSubscriptionById(id);
        LocalDate baseDate = (sub.getExpiryDate() != null && sub.getExpiryDate().isAfter(LocalDate.now()))
                ? sub.getExpiryDate()
                : LocalDate.now();
        boolean isYearly = sub.getPlanType() != null && sub.getPlanType().toUpperCase().contains("YEAR");
        sub.setExpiryDate(isYearly ? baseDate.plusYears(1) : baseDate.plusMonths(1));
        return subscriptionRepository.save(sub);
    }

    public Subscription cancelSubscription(Long id) {
        Subscription sub = getSubscriptionById(id);
        sub.setExpiryDate(LocalDate.now().minusDays(1));
        return subscriptionRepository.save(sub);
    }
}
