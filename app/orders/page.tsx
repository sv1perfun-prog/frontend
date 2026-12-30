import Container from "@/components/Container";
import RequireAuth from "@/features/auth/components/RequireAuth";
import OrderList from "@/features/orders/components/OrderList";

export default function OrdersPage() {
  return (
    <Container>
      <RequireAuth action="to see your orders.">
        <OrderList />
      </RequireAuth>
    </Container>
  );
}
