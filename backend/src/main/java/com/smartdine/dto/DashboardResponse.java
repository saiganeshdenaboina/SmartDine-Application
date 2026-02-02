package com.smartdine.dto;

/**
 * DTO for admin dashboard response.
 */
public class DashboardResponse {
    private double totalSales;
    private long totalOrders;
    private long totalFoodItems;
    private long todayOrders;
    private double todaySales;

    public DashboardResponse(double totalSales, long totalOrders, long totalFoodItems, 
                            long todayOrders, double todaySales) {
        this.totalSales = totalSales;
        this.totalOrders = totalOrders;
        this.totalFoodItems = totalFoodItems;
        this.todayOrders = todayOrders;
        this.todaySales = todaySales;
    }

    public double getTotalSales() {
        return totalSales;
    }

    public void setTotalSales(double totalSales) {
        this.totalSales = totalSales;
    }

    public long getTotalOrders() {
        return totalOrders;
    }

    public void setTotalOrders(long totalOrders) {
        this.totalOrders = totalOrders;
    }

    public long getTotalFoodItems() {
        return totalFoodItems;
    }

    public void setTotalFoodItems(long totalFoodItems) {
        this.totalFoodItems = totalFoodItems;
    }

    public long getTodayOrders() {
        return todayOrders;
    }

    public void setTodayOrders(long todayOrders) {
        this.todayOrders = todayOrders;
    }

    public double getTodaySales() {
        return todaySales;
    }

    public void setTodaySales(double todaySales) {
        this.todaySales = todaySales;
    }
}
