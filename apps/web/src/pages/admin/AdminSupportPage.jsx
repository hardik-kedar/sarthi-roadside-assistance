import { useEffect, useState } from "react";

import apiClient from "../../services/api-client";

import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Loader from "../../components/ui/Loader";
import EmptyState from "../../components/ui/EmptyState";
import AdminBottomNav from "../../components/ui/AdminBottomNav";

export default function AdminSupportPage() {
  const [loading, setLoading] =
    useState(true);

  const [tickets, setTickets] =
    useState([]);

  useEffect(() => {
    const fetchTickets =
      async () => {
        try {
          const response =
            await apiClient.get(
              "/admin/support"
            );

          const supportData =
            response.data?.tickets ||
            response.data?.data ||
            response.data ||
            [];

          setTickets(
            supportData
          );
        } catch (error) {
          console.error(
            "Failed to fetch support tickets:",
            error
          );
        } finally {
          setLoading(false);
        }
      };

    fetchTickets();
  }, []);

  const handleResolve =
    async (ticketId) => {
      try {
        await apiClient.patch(
          `/admin/support/${ticketId}`,
          {
            status:
              "resolved",
          }
        );

        setTickets((prev) =>
          prev.map((ticket) =>
            ticket._id ===
            ticketId
              ? {
                  ...ticket,
                  status:
                    "resolved",
                }
              : ticket
          )
        );
      } catch (error) {
        console.error(
          "Failed to resolve ticket:",
          error
        );
      }
    };

  if (loading) {
    return (
      <Loader text="Loading support tickets..." />
    );
  }

  return (
    <div className="min-h-screen bg-sarthi-900 px-4 py-6 pb-24 text-sarthi-200">
      
      <PageHeader
        title="Support & Disputes"
        subtitle="Manage complaints, refunds, and platform disputes."
      />

      <div className="mt-8 space-y-4">
        {tickets.length ===
        0 ? (
          <EmptyState
            title="No Support Tickets"
            subtitle="New complaints and disputes will appear here."
          />
        ) : (
          tickets.map(
            (ticket) => (
              <Card
                key={
                  ticket._id
                }
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold">
                      {
                        ticket.subject
                      }
                    </h2>

                    <p className="mt-2 text-sarthi-400">
                      {
                        ticket.description
                      }
                    </p>

                    <p className="mt-2 text-sm text-sarthi-400">
                      Type:{" "}
                      {
                        ticket.type
                      }
                    </p>
                  </div>

                  <Badge
                    variant={
                      ticket.status ===
                      "resolved"
                        ? "success"
                        : "warning"
                    }
                  >
                    {
                      ticket.status
                    }
                  </Badge>
                </div>

                {ticket.status !==
                  "resolved" && (
                  <Button
                    fullWidth
                    className="mt-6"
                    onClick={() =>
                      handleResolve(
                        ticket._id
                      )
                    }
                  >
                    Mark Resolved
                  </Button>
                )}
              </Card>
            )
          )
        )}
      </div>

      <AdminBottomNav />
    </div>
  );
}